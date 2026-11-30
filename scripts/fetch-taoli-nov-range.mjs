#!/usr/bin/env node
/**
 * 统一按指定日期区间（默认 2026-11-23 ~ 2026-11-29）刷新桃李面包三项业务 11 月数据：
 *   - ToC (465)      -> products.toc.september + compare + entries + platform_entries.toc
 *   - ToB 商超 (464)  -> products.tob.september + compare + entries + platform_entries.tob
 *   - ToB 代工 (8068) -> products.oem.current + compare + platform_entries.oem
 *
 * 保留各自的 before 基线（ToC/ToB 商超为 10月 2026-10-29，ToB 代工为优化前 2026-11-18）。
 *
 * 用法：
 *   node scripts/fetch-taoli-nov-range.mjs --dry-run
 *   node scripts/fetch-taoli-nov-range.mjs --start 2026-11-23 --end 2026-11-29
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envPath = path.join(root, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf-8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('=');
    if (i < 0) continue;
    const key = t.slice(0, i).trim();
    const val = t.slice(i + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key && val && !process.env[key]) process.env[key] = val;
  }
}

const args = process.argv.slice(2);
const getFlag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 ? args[i + 1] : fallback;
};
const DRY_RUN = args.includes('--dry-run');
const START_DATE = getFlag('start', '2026-11-23');
const END_DATE = getFlag('end', '2026-11-29');

const API_BASE = process.env.GEO_API_BASE || 'https://api.geotopone.com';
const USERNAME = process.env.GEO_USER;
const PASSWORD = process.env.GEO_PASS;
if (!USERNAME || !PASSWORD) {
  console.error('缺少 GEO_USER / GEO_PASS');
  process.exit(1);
}

const NO_DATA = '-';
const num = (v) => (v === null || v === undefined || v === '' ? null : Number(v));
const isBlank = (v) => v === null || v === undefined || v === '';
function fmtRate(v) {
  if (isBlank(v)) return NO_DATA;
  const n = Number(v);
  return Number.isFinite(n) ? `${n.toFixed(1)}%` : NO_DATA;
}
function fmtDate(v) {
  if (!v) return '--';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return String(v).slice(0, 10).replace(/-/g, '/');
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}
function productFullName(b) {
  const product = b.display_name || b.product_name || '';
  const brand = b.brand_name || '';
  if (product && brand && product !== brand && !product.includes(brand) && !brand.includes(product)) {
    return `${brand}${product}`;
  }
  return product || brand || '-';
}
function rankingWithTrueRank(fullList, valueFn) {
  const indexed = (fullList || []).map((b, i) => ({
    name: productFullName(b),
    value: valueFn(b),
    isTarget: !!(b.is_target ?? b.is_self),
    rank: b.rank ?? (i + 1),
  }));
  const leaders = indexed.filter((b) => !b.isTarget).slice(0, 4);
  const self = indexed.find((b) => b.isTarget);
  return self ? [...leaders, self] : leaders;
}

let cookie = '';
async function login() {
  const res = await fetch(new URL('/login', API_BASE), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: USERNAME, password: PASSWORD }),
  });
  const json = await res.json();
  if (!json.ok) throw new Error(`登录失败: ${json.error}`);
  cookie = (res.headers.getSetCookie?.() || [res.headers.get('set-cookie')])
    .filter(Boolean)
    .map((c) => c.split(';')[0])
    .filter((pair) => pair.slice(pair.indexOf('=') + 1).length > 0)
    .join('; ');
  return json.user;
}

async function api(pathname, params = {}, { optional = false } = {}) {
  const url = new URL(pathname, API_BASE);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  }
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { cookie }, signal: AbortSignal.timeout(45000) });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || res.status);
      return json;
    } catch (e) {
      lastErr = e;
      if (attempt < 3) await new Promise((r) => setTimeout(r, 800 * attempt));
    }
  }
  if (optional) {
    console.warn(`  ! ${pathname} 不可用（${lastErr.message}）`);
    return null;
  }
  throw new Error(`${pathname} 失败: ${lastErr.message}`);
}

function buildSnapshot(stats, influence, top1, top3, platformMap, entriesList) {
  const self = (influence?.data?.list || []).find((b) => b.is_target) || {};
  const selfTop1 = (top1?.data?.list || []).find((b) => b.is_self ?? b.is_target);
  const selfTop3 = (top3?.data?.list || []).find((b) => b.is_self ?? b.is_target);
  return {
    mention_rate: num(stats.data.brand_mention_rate),
    top1_mention_rate: num(selfTop1?.selected_top_mention_rate ?? stats.data.top1_mention_rate),
    top3_mention_rate: num(selfTop3?.selected_top_mention_rate ?? stats.data.top3_mention_rate),
    avg_position: num(stats.data.avg_position),
    influence_score: num(self.influence_score),
    influence_rank: self.rank ?? null,
    conversations: influence?.data?.total_conversations ?? null,
    platforms: (stats.data.platform_stats || []).map((p) => ({
      platform_id: p.platform_id,
      name: p.platform_name,
      mention_rate: num(p.brand_mention_rate),
      avg_position: num(p.avg_position),
      platform_name: p.platform_name || platformMap[p.platform_id]?.name || `平台${p.platform_id}`,
    })),
    covered_entries: (entriesList || []).filter((e) => Number(e.mention_rate) > 0).length,
    as_of: `${START_DATE}~${END_DATE}`,
  };
}

async function fetchProjectRange(projectId, startDate, endDate) {
  const range = { project_id: projectId, start_date: startDate, end_date: endDate };
  const [dates, platformsRes, stats, influence, compare, top1, top3, citations, articles, entries] = await Promise.all([
    api(`/api/projects/${projectId}/data-dates`, {}, { optional: true }),
    api('/api/platforms', { project_id: projectId }),
    api('/api/conversations/stats', range),
    api('/api/competitors/influence', range),
    api('/api/competitors/compare', range),
    api('/api/competitors/top-mention-rate', { ...range, top_type: 'top1', page_size: 100 }, { optional: true }),
    api('/api/competitors/top-mention-rate', { ...range, top_type: 'top3', page_size: 100 }, { optional: true }),
    api('/api/citations/stats', range, { optional: true }),
    api('/api/citations/articles', { ...range, page: 1, page_size: 10, sort_by: 'total_citations', sort_order: 'desc' }, { optional: true }),
    api('/api/entries', { ...range, page: 1, page_size: 100, sort_by: 'mention_rate', sort_order: 'desc' }),
  ]);

  const platforms = platformsRes.data || [];
  const platformMap = Object.fromEntries(platforms.map((pl) => [pl.id, pl]));
  const snap = buildSnapshot(stats, influence, top1, top3, platformMap, entries.data.list);

  const cmp = {
    mention_rate: rankingWithTrueRank(compare.data.mention_rate_ranking, (b) => `${num(b.mention_rate)}%`),
    top1: rankingWithTrueRank(top1?.data?.list || [], (b) => `${num(b.selected_top_mention_rate ?? b.top1_mention_rate)}%`),
    influence: rankingWithTrueRank(influence.data.list, (b) => String(b.rank)),
  };

  const platformEntries = {};
  for (const pl of platforms) {
    const plRes = await api('/api/entries', {
      ...range,
      page: 1,
      page_size: 100,
      sort_by: 'mention_rate',
      sort_order: 'desc',
      platform_ids: String(pl.id),
    });
    platformEntries[String(pl.id)] = (plRes.data.list || []).map((e) => ({
      entry_name: e.entry_name,
      mention_rate: fmtRate(e.mention_rate),
      top1_mention_rate: fmtRate(e.top1_mention_rate),
      last_conversation_time: fmtDate(e.last_conversation_time),
      last_screenshot_url: e.last_screenshot_url || null,
    }));
  }

  return {
    recentDates: (dates?.data?.dates || []).filter((d) => d >= '2026-11-18').sort(),
    snap,
    cmp,
    citations,
    articles,
    entries: entries.data.list || [],
    platformEntries,
  };
}

async function main() {
  const user = await login();
  console.log(`已登录: ${user.name} (${user.company_name})`);
  console.log(`目标区间: ${START_DATE} ~ ${END_DATE}${DRY_RUN ? ' [DRY RUN]' : ''}\n`);

  const reportPath = path.join(root, 'src/data/taoliSeptemberReport.json');
  const entriesPath = path.join(root, 'src/data/platform_entries.json');
  const report = JSON.parse(readFileSync(reportPath, 'utf-8'));
  const platformEntries = JSON.parse(readFileSync(entriesPath, 'utf-8'));

  const projects = [
    { key: 'toc', id: 465, label: '桃李面包 ToC', snapField: 'september' },
    { key: 'oem', id: 8068, label: '桃李面包 ToB 代工', snapField: 'current' },
    { key: 'tob', id: 464, label: '桃李面包 ToB 商超', snapField: 'september' },
  ];

  const citeList = (articles) => (articles?.data?.list || []).map((a, i) => ({
    rank: i + 1,
    src: a.platform_name || a.domain || '',
    title: a.title,
    cites: a.total_citations,
    domain: a.domain,
  }));

  for (const p of projects) {
    const res = await fetchProjectRange(p.id, START_DATE, END_DATE);
    console.log(`=== ${p.label} (${p.id}) ===`);
    console.log('  近期采集日:', res.recentDates.join(', '));
    console.log('  核心指标:', JSON.stringify({
      mention_rate: res.snap.mention_rate,
      top1: res.snap.top1_mention_rate,
      top3: res.snap.top3_mention_rate,
      rank: res.snap.influence_rank,
      conversations: res.snap.conversations,
      covered: `${res.snap.covered_entries}/${res.entries.length}`,
    }));
    console.log('  提及率榜:', res.cmp.mention_rate.map((x) => `#${x.rank} ${x.name}(${x.value}${x.isTarget ? '*' : ''})`).join(' | '));
    console.log('  Top1榜:', res.cmp.top1.map((x) => `#${x.rank} ${x.name}(${x.value}${x.isTarget ? '*' : ''})`).join(' | '));
    console.log('  综合榜:', res.cmp.influence.map((x) => `NO.${x.rank} ${x.name}${x.isTarget ? '*' : ''}`).join(' | '));
    console.log('  分平台词条数:', Object.entries(res.platformEntries).map(([k, v]) => `${k}:${v.length}`).join(', '));
    console.log('');

    const target = report.products[p.key];
    target[p.snapField] = res.snap;
    target.compare = res.cmp;
    if (p.key === 'oem') {
      target.current_date = `${START_DATE}~${END_DATE}`;
      target.current_date_label = '11月23日—29日';
    } else {
      target.citations = {
        ...target.citations,
        september: citeList(res.articles),
        september_total: res.citations?.data?.total_citations ?? null,
        september_rate: num(res.citations?.data?.citation_rate),
      };
      target.entries_all = res.entries.map((e) => ({
        name: e.entry_name,
        mention_rate: num(e.mention_rate),
        top1_mention_rate: num(e.top1_mention_rate),
      }));
    }
    platformEntries[p.key] = res.platformEntries;
  }

  report.meta = {
    ...report.meta,
    fetched_at: new Date().toISOString(),
    label: '2026年11月',
    september_date: `${START_DATE}~${END_DATE}`,
    tob_date: `${START_DATE}~${END_DATE}`,
    oem_date: `${START_DATE}~${END_DATE}`,
    nov_range_start: START_DATE,
    nov_range_end: END_DATE,
  };
  report.platform_entries = platformEntries;

  if (!DRY_RUN) {
    writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf-8');
    writeFileSync(entriesPath, JSON.stringify(platformEntries, null, 2), 'utf-8');
    console.log('已写入 src/data/taoliSeptemberReport.json 与 src/data/platform_entries.json');
  } else {
    console.log('[DRY RUN] 未写入文件');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
