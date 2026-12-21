import type { APIRoute } from 'astro';

export const prerender = false;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=1800, s-maxage=3600' },
  });

const normalise = (raw: string) => {
  let value = raw.trim();
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;
  try {
    const url = new URL(value);
    if (!url.hostname.includes('.')) return null;
    return { domain: url.hostname.replace(/^www\./i, ''), href: url.href };
  } catch {
    return null;
  }
};

export const GET: APIRoute = async ({ url }) => {
  const target = normalise(url.searchParams.get('url') ?? '');
  if (!target) return json({ error: 'invalid_url' }, 400);

  const listUrl = `https://api.ooni.io/api/v1/measurements?domain=${encodeURIComponent(target.domain)}&probe_cc=EG&limit=20&order=desc`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    const res = await fetch(listUrl, {
      headers: { accept: 'application/json', 'user-agent': 'abdelhay-art-tools/1.0 (+https://abdelhay.art)' },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return json({ error: 'ooni_unavailable', status: res.status }, 502);
    const payload = (await res.json()) as { results?: Array<Record<string, unknown>> };
    const results = payload.results ?? [];
    const counts = { total: results.length, ok: 0, confirmed: 0, anomaly: 0, failure: 0 };
    for (const m of results) {
      if (m.confirmed) counts.confirmed += 1;
      else if (m.anomaly) counts.anomaly += 1;
      else if (m.failure) counts.failure += 1;
      else counts.ok += 1;
    }
    const measurements = results.map((m) => ({
      when: m.measurement_start_time ?? null,
      blocking: (m.scores as Record<string, number> | undefined)?.blocking_general ?? null,
      anomaly: m.anomaly ?? null,
      confirmed: m.confirmed ?? null,
      failure: m.failure ?? null,
      network: m.probe_asn ?? null,
      report: m.report_id ?? null,
    }));
    return json({ domain: target.domain, country: 'EG', sample: results.length, counts, measurements, source: 'OONI API' });
  } catch (error) {
    const aborted = error instanceof Error && error.name === 'AbortError';
    return json(
      aborted
        ? { error: 'ooni_timeout', detail: 'OONI did not answer within 9 seconds. Try again in a moment.' }
        : { error: 'fetch_failed', detail: String(error) },
      504,
    );
  }
};
