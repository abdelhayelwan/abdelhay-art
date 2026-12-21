/**
 * Writes real IPTC-IIM (Photoshop APP13) and XMP metadata into JPEG/PNG bytes.
 * No DOM needed — this runs in the browser and in Node.
 */

export interface MetaFields {
  credit?: string;
  source?: string;
  date?: string;
  rights?: string;
  description?: string;
  title?: string;
}

const enc = new TextEncoder();

const XMP_NS =
  'xmlns:dc="http://purl.org/dc/elements/1.1/" ' +
  'xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" ' +
  'xmlns:xmp="http://ns.adobe.com/xap/1.0/"';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildXmp(f: MetaFields): string {
  const parts: string[] = [];
  if (f.credit) {
    parts.push(`<dc:creator><rdf:Seq><rdf:li>${esc(f.credit)}</rdf:li></rdf:Seq></dc:creator>`);
    parts.push(`<photoshop:Credit>${esc(f.credit)}</photoshop:Credit>`);
  }
  if (f.source) parts.push(`<photoshop:Source>${esc(f.source)}</photoshop:Source>`);
  if (f.title) {
    parts.push(`<dc:title><rdf:Alt><rdf:li xml:lang="x-default">${esc(f.title)}</rdf:li></rdf:Alt></dc:title>`);
    parts.push(`<photoshop:Headline>${esc(f.title)}</photoshop:Headline>`);
  }
  if (f.description) {
    parts.push(`<dc:description><rdf:Alt><rdf:li xml:lang="x-default">${esc(f.description)}</rdf:li></rdf:Alt></dc:description>`);
  }
  if (f.rights) {
    parts.push(`<dc:rights><rdf:Alt><rdf:li xml:lang="x-default">${esc(f.rights)}</rdf:li></rdf:Alt></dc:rights>`);
  }
  if (f.date) parts.push(`<xmp:CreateDate>${esc(f.date)}T00:00:00</xmp:CreateDate>`);

  return (
    '<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>\n' +
    '<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="abdelhay.art tools">\n' +
    ' <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">\n' +
    `  <rdf:Description rdf:about="" ${XMP_NS}>\n` +
    parts.map((p) => `   ${p}`).join('\n') +
    '\n  </rdf:Description>\n' +
    ' </rdf:RDF>\n' +
    '</x:xmpmeta>\n' +
    '<?xpacket end="w"?>'
  );
}

function dataset(record: number, id: number, value: string): number[] {
  const bytes = Array.from(enc.encode(value));
  const out = [0x1c, record, id];
  if (bytes.length < 0x8000) {
    out.push((bytes.length >> 8) & 0xff, bytes.length & 0xff);
  } else {
    out.push(0x80, 0x04, (bytes.length >>> 24) & 0xff, (bytes.length >> 16) & 0xff, (bytes.length >> 8) & 0xff, bytes.length & 0xff);
  }
  return [...out, ...bytes];
}

/** IPTC-IIM block; dataset 1:90 declares UTF-8. */
export function buildIptc(f: MetaFields): Uint8Array {
  const out: number[] = [];
  out.push(...dataset(1, 90, '\u001b%G'));
  if (f.title) out.push(...dataset(2, 5, f.title));
  if (f.date) out.push(...dataset(2, 55, f.date.replace(/-/g, '')));
  if (f.credit) {
    out.push(...dataset(2, 80, f.credit));
    out.push(...dataset(2, 110, f.credit));
  }
  if (f.source) out.push(...dataset(2, 115, f.source));
  if (f.rights) out.push(...dataset(2, 116, f.rights));
  if (f.description) out.push(...dataset(2, 120, f.description));
  return new Uint8Array(out);
}

const u16 = (n: number) => [(n >> 8) & 0xff, n & 0xff];
const u32 = (n: number) => [(n >>> 24) & 0xff, (n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];

function app1Xmp(xmp: string): Uint8Array {
  const ns = enc.encode('http://ns.adobe.com/xap/1.0/\u0000');
  const body = enc.encode(xmp);
  return new Uint8Array([0xff, 0xe1, ...u16(2 + ns.length + body.length), ...ns, ...body]);
}

function app13Iptc(iptc: Uint8Array): Uint8Array {
  const sig = enc.encode('Photoshop 3.0\u0000');
  const resource = [
    ...enc.encode('8BIM'),
    0x04, 0x04,
    0x00, 0x00,
    ...u32(iptc.length),
    ...iptc,
  ];
  if (iptc.length % 2 === 1) resource.push(0x00);
  const body = [...sig, ...resource];
  return new Uint8Array([0xff, 0xed, ...u16(body.length + 2), ...body]);
}

export function embedJpeg(input: Uint8Array, fields: MetaFields): Uint8Array {
  if (input[0] !== 0xff || input[1] !== 0xd8) throw new Error('not a JPEG');
  const xmpSeg = app1Xmp(buildXmp(fields));
  const iptcSeg = app13Iptc(buildIptc(fields));
  const out = new Uint8Array(2 + xmpSeg.length + iptcSeg.length + (input.length - 2));
  out.set(input.subarray(0, 2), 0);
  out.set(xmpSeg, 2);
  out.set(iptcSeg, 2 + xmpSeg.length);
  out.set(input.subarray(2), 2 + xmpSeg.length + iptcSeg.length);
  return out;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const typeBytes = enc.encode(type);
  const out = new Uint8Array(12 + data.length);
  out.set(u32(data.length), 0);
  out.set(typeBytes, 4);
  out.set(data, 8);
  const crcInput = new Uint8Array(4 + data.length);
  crcInput.set(typeBytes, 0);
  crcInput.set(data, 4);
  out.set(u32(crc32(crcInput)), 8 + data.length);
  return out;
}

function itxt(keyword: string, text: string): Uint8Array {
  return chunk('iTXt', new Uint8Array([...enc.encode(keyword), 0, 0, 0, 0, 0, ...enc.encode(text)]));
}

// iTXt is UTF-8; tEXt is Latin-1 only, which mangles Arabic in most readers.
function textChunk(keyword: string, text: string): Uint8Array {
  return itxt(keyword, text);
}

export function embedPng(input: Uint8Array, fields: MetaFields): Uint8Array {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (let i = 0; i < 8; i++) if (input[i] !== sig[i]) throw new Error('not a PNG');

  const add: Uint8Array[] = [itxt('XML:com.adobe.xmp', buildXmp(fields))];
  if (fields.credit) add.push(textChunk('Author', fields.credit));
  if (fields.description) add.push(textChunk('Description', fields.description));
  if (fields.rights) add.push(textChunk('Copyright', fields.rights));
  if (fields.source) add.push(textChunk('Source', fields.source));
  if (fields.date) add.push(textChunk('Creation Time', fields.date));

  const ihdrLength =
    (input[8] << 24) | (input[9] << 16) | (input[10] << 8) | input[11];
  const insertAt = 8 + 12 + ihdrLength;
  const total = add.reduce((sum, c) => sum + c.length, 0);
  const out = new Uint8Array(input.length + total);
  out.set(input.subarray(0, insertAt), 0);
  let offset = insertAt;
  for (const c of add) {
    out.set(c, offset);
    offset += c.length;
  }
  out.set(input.subarray(insertAt), offset);
  return out;
}
