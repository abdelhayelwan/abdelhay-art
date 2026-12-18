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

  const since = new Date(Date.now() - 1000 * 60 * 60 * 24 * 365).toISOString().slice(0, 10);
  const until = new Date().toISOString().slice(0, 10);
  const aggUrl = `https://api.ooni.io/api/v1/aggregation?domain=${encodeURIComponent(target.domain)}&probe_cc=EG&since=${since}&until=${until}`;
  const listUrl = `https://api.ooni.io/api/v1/measurements?domain=${encodeURIComponent(target.domain)}&probe_cc=EG&limit=5`;

  try {
    const [aggRes, listRes] = await Promise.all([
      fetch(aggUrl, { headers: { accept: 'application/json' } }),
      fetch(listUrl, { headers: { accept: 'application/json' } }),
    ]);
    if (!aggRes.ok) return json({ error: 'ooni_unavailable', status: aggRes.status }, 502);
    const agg = (await aggRes.json()) as { result?: Record<string, number> };
    const list = listRes.ok ? ((await listRes.json()) as { results?: Array<Record<string, unknown>> }) : { results: [] };
    const r = agg.result ?? {};
    const measurements = (list.results ?? []).map((m) => ({
      when: m.measurement_start_time ?? m.measurement_start_time,
      blocking: (m.scores as Record<string, number> | undefined)?.blocking_general ?? null,
      anomaly: m.anomaly ?? null,
      confirmed: m.confirmed ?? null,
      failure: m.failure ?? null,
      network: m.probe_asn ?? null,
      report: m.report_id ?? null,
    }));
    return json({
      domain: target.domain,
      country: 'EG',
      window: { since, until },
      counts: {
        total: r.measurement_count ?? 0,
        ok: r.ok_count ?? 0,
        confirmed: r.confirmed_count ?? 0,
        anomaly: r.anomaly_count ?? 0,
        failure: r.failure_count ?? 0,
      },
      measurements,
      source: 'OONI API',
    });
  } catch (error) {
    return json({ error: 'fetch_failed', detail: String(error) }, 502);
  }
};
