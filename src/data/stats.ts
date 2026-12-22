import { timeline, services, designItems, investigations } from './site';
import { writing } from './writing';

// Every public number on the site is computed here from the content data,
// so publishing something new updates the counts by itself.

export const CAREER_START = 2009;
export const currentYear = new Date().getFullYear();
export const yearsOfExperience = currentYear - CAREER_START;

const groupCount = (id: string) => writing.find((g) => g.id === id)?.items.length ?? 0;

export const writingTotal = writing.reduce((n, g) => n + g.items.length, 0);
export const coverageCount = groupCount('coverage');
export const madaratCount = groupCount('madarat');
export const mediumCount = groupCount('medium');
export const linkedinCount = groupCount('linkedin');
export const investigationsCount = investigations.length;
export const servicesCount = services.length;
export const worksCount = designItems.length;
export const essaysCount = writingTotal - madaratCount;
// One piece is published in both Arabic and English, so it counts once.
export const publishedPieces = writingTotal - 1;
export const employersCount = timeline.filter((item: any) => !item.freelance).length;

const AR_WORDS = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة',
  'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر', 'عشرون'];

const EN_WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

/** Arabic-Indic digits, e.g. 17 -> ١٧ */
export const arNum = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

/** Arabic number word for 1–20, falling back to digits above that. */
export const arWord = (n: number) => AR_WORDS[n] ?? arNum(n);

/** English number word for 1–20, falling back to digits above that. */
export const enWord = (n: number) => EN_WORDS[n] ?? String(n);

/** Same, capitalised for the start of a sentence. */
export const enWordCap = (n: number) => { const w = enWord(n); return w.charAt(0).toUpperCase() + w.slice(1); };
