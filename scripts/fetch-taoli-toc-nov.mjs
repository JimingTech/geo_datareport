#!/usr/bin/env node
/**
 * 只更新桃李 ToC（项目 465）到 11 月月报。
 *   10月 = 沿用报告里已有的 2026-10-29 快照（写入 before）
 *   11月 = 2026-11-25 单日（写入 september 字段，页面标签为「11月」）
 * ToB 竞品、词条、投放引用列表不改。
 */
import { writeFileSync, existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envPath = path.join(root, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf-8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('=');
    if (i === -1) continue;
    const key = t.slice(0, i).trim();
    const val = t.slice(i + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key && val && !process.env[key]) process.env[key] = val;
  }
}

const API_BASE = process.env.GEO_API_BASE || 'https://api.geotopone.com';
const USERNAME = process.env.GEO_USER;
const PASSWORD = process.env.GEO_PASS;
if (!USERNAME || !PASSWORD) {
  console.error('缺少 GEO_USER / GEO_PASS');
  process.exit(1);
}

const PROJECT_ID = 465;
const NOV_DATE = '2026-11-25';
const OCT_START = '2026-10-01';
const OCT_END = '2026-10-29';
const NOV_START = '2026-11-01';
const NOV_END = '2026-11-25';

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

function snapshot(stats, influence, top1, top3) {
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
    })),
  };
}

function ranking(list, valueFn) {
  return (list || []).map((b, i) => ({
    name: productFullName(b),
    value: valueFn(b),
    isTarget: !!(b.is_target ?? b.is_self),
    rank: b.rank ?? (b.is_target || b.is_self ? null : i + 1),
  }));
}

function topFourPlusSelf(list) {
  const rows = list || [];
  const leaders = rows.filter((b) => !(b.is_target || b.is_self)).slice(0, 4);
  const self = rows.find((b) => b.is_target || b.is_self);
  return self ? [...leaders, self] : leaders;
}

async function fetchDay(date) {
  const range = { project_id: PROJECT_ID, start_date: date, end_date: date };
  const [stats, influence, compare, top1, top3, citations, articles, entries] = await Promise.all([
    api('/api/conversations/stats', range),
    api('/api/competitors/influence', range),
    api('/api/competitors/compare', range),
    api('/api/competitors/top-mention-rate', { ...range, top_type: 'top1', page_size: 100 }, { optional: true }),
    api('/api/competitors/top-mention-rate', { ...range, top_type: 'top3', page_size: 100 }, { optional: true }),
    api('/api/citations/stats', range, { optional: true }),
    api('/api/citations/articles', { ...range, page: 1, page_size: 10, sort_by: 'total_citations', sort_order: 'desc' }, { optional: true }),
    api('/api/entries', { ...range, page: 1, page_size: 100, sort_by: 'mention_rate', sort_order: 'desc' }),
  ]);
  return { stats, influence, compare, top1, top3, citations, articles, entries };
}

async function monthVolume(start, end) {
  const range = { project_id: PROJECT_ID, start_date: start, end_date: end };
  const [citations, articles, entries] = await Promise.all([
    api('/api/citations/stats', range),
    api('/api/citations/articles', { ...range, page: 1, page_size: 1 }),
    api('/api/entries', { ...range, page: 1, page_size: 1 }),
  ]);
  return {
    conversations: citations.data.total_conversations || 0,
    citations: citations.data.total_citations || 0,
    articles: articles.data.total || 0,
    entries: entries.data.total || 0,
  };
}

async function main() {
  const user = await login();
  console.log(`已登录: ${user.name} (${user.company_name})`);

  const reportPath = path.join(root, 'src/data/taoliSeptemberReport.json');
  const entriesPath = path.join(root, 'src/data/platform_entries.json');
  const report = JSON.parse(readFileSync(reportPath, 'utf-8'));
  const platformEntries = JSON.parse(readFileSync(entriesPath, 'utf-8'));
  if (report.meta?.september_date === NOV_DATE && !process.argv.includes('--force')) {
    console.error('11月 ToC 已经写入。再跑会把 10月基线盖成 11月。确认要重拉时加 --force。');
    process.exit(1);
  }

  const platforms = (await api('/api/platforms', { project_id: PROJECT_ID })).data || [];
  const platformMap = Object.fromEntries(platforms.map((pl) => [pl.id, pl]));
  const nov = await fetchDay(NOV_DATE);

  const namePlatform = (list) => (list || []).map((x) => ({
    ...x,
    platform_name: x.platform_name || platformMap[x.platform_id]?.name || `平台${x.platform_id}`,
  }));

  const novSnap = snapshot(nov.stats, nov.influence, nov.top1, nov.top3);
  novSnap.platforms = namePlatform(novSnap.platforms);
  novSnap.covered_entries = (nov.entries.data.list || []).filter((e) => Number(e.mention_rate) > 0).length;

  const citeList = (articles) => (articles?.data?.list || []).map((a, i) => ({
    rank: i + 1,
    src: a.platform_name || a.domain || '',
    title: a.title,
    cites: a.total_citations,
    domain: a.domain,
  }));

  const toc = report.products.toc;
  const octoberSnap = toc.september;
  toc.before = octoberSnap;
  toc.september = novSnap;
  toc.compare = {
    mention_rate: ranking(topFourPlusSelf(nov.compare.data.mention_rate_ranking), (b) => `${num(b.mention_rate)}%`),
    top1: ranking(topFourPlusSelf(nov.top1?.data?.list || []), (b) => `${num(b.selected_top_mention_rate ?? b.top1_mention_rate)}%`),
    influence: ranking(topFourPlusSelf(nov.influence.data.list), (b) => String(b.rank)),
  };
  toc.citations = {
    ...toc.citations,
    september: citeList(nov.articles),
    september_total: nov.citations?.data?.total_citations ?? null,
    september_rate: num(nov.citations?.data?.citation_rate),
  };
  toc.entries_all = (nov.entries.data.list || []).map((e) => ({
    name: e.entry_name,
    mention_rate: num(e.mention_rate),
    top1_mention_rate: num(e.top1_mention_rate),
  }));

  platformEntries.toc = {};
  for (const pl of platforms) {
    const entries = await api('/api/entries', {
      project_id: PROJECT_ID,
      start_date: NOV_DATE,
      end_date: NOV_DATE,
      page: 1,
      page_size: 100,
      sort_by: 'mention_rate',
      sort_order: 'desc',
      platform_ids: String(pl.id),
    });
    platformEntries.toc[String(pl.id)] = (entries.data.list || []).map((e) => ({
      entry_name: e.entry_name,
      mention_rate: fmtRate(e.mention_rate),
      top1_mention_rate: fmtRate(e.top1_mention_rate),
      last_conversation_time: fmtDate(e.last_conversation_time),
      last_screenshot_url: e.last_screenshot_url || null,
    }));
    console.log(`平台 ${pl.name}(${pl.id}) 词条 ${platformEntries.toc[String(pl.id)].length} 条`);
  }

  const octVol = await monthVolume(OCT_START, OCT_END);
  const novVol = await monthVolume(NOV_START, NOV_END);
  const scope = report.scope;
  scope.calendar_days = 25;
  scope.conversations = scope.conversations - octVol.conversations + novVol.conversations;
  scope.articles = scope.articles - octVol.articles + novVol.articles;
  scope.citations = scope.citations - octVol.citations + novVol.citations;
  scope.entries = scope.entries - octVol.entries + novVol.entries;

  report.meta = {
    ...report.meta,
    fetched_at: new Date().toISOString(),
    label: '2026年11月',
    before_date: '2026-10-29',
    september_date: NOV_DATE,
    before_label: '10月',
    september_label: '11月',
    toc_updated: true,
    tob_updated: false,
  };

  console.log('11月 ToC', JSON.stringify({
    mention_rate: novSnap.mention_rate,
    top1: novSnap.top1_mention_rate,
    top3: novSnap.top3_mention_rate,
    rank: novSnap.influence_rank,
    covered: novSnap.covered_entries,
  }));
  console.log('10月 ToC', JSON.stringify({
    mention_rate: octoberSnap.mention_rate,
    top1: octoberSnap.top1_mention_rate,
    top3: octoberSnap.top3_mention_rate,
    rank: octoberSnap.influence_rank,
  }));
  console.log('compare', JSON.stringify(toc.compare, null, 2));
  console.log('volume oct', JSON.stringify(octVol));
  console.log('volume nov', JSON.stringify(novVol));
  console.log('scope', JSON.stringify(scope));

  writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf-8');
  writeFileSync(entriesPath, JSON.stringify(platformEntries, null, 2), 'utf-8');
  console.log('已写回 ToC，ToB 未改');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
