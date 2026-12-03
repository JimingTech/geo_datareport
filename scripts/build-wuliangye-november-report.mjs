/**
 * 生成五粮液 11 月报告数据。项目用①，不用中位数。
 * 优化前取数据系统①项目 2026-09-29：提及率、Top1、Top3、综合竞品排名都用总览口径。
 * 普五八代优化前综合排名按确认改为 NO.3。
 * 提及率与《五粮液3个产品线 GEO 数据及 KPI 规划-V4 9.30》总计行一致。
 * 表里的平均提及位次不写入页面。
 * 11 月 = 2026-11-25。
 * 页面只写「优化前 / 2026年11月」，不写具体取数日，不写位次。
 * 投放 / 引用文章取截止 2026-12-02 的中位数投放统计表。
 * 输出: src/data/wuliangyeNovemberReport.json
 */
import { readFileSync, writeFileSync } from 'fs';

const novExtra = JSON.parse(readFileSync('src/data/nov_entries_sentiments.json', 'utf8'));
const deliveryRaw = JSON.parse(readFileSync('src/data/delivery_excel_1202.json', 'utf8'));

const products = [
  { id: 6960, key: 'jingdian', name: '经典五粮液', brandMatch: '经典五粮液' },
  { id: 6958, key: 'puwu', name: '普五八代', brandMatch: '五粮液普五八代' },
  { id: 6964, key: 'du39', name: '39度五粮液', brandMatch: '39度五粮液' },
];

function loadReport(id, tag) {
  return JSON.parse(readFileSync(`src/data/geoReport_${id}_${tag}.json`, 'utf8'));
}

const pct = (v) => (v == null ? '-' : `${Number(v)}%`);
const kw = (list) => (list || []).map((k) => (typeof k === 'string' ? k : k.tag_name_zh || k.tag_name)).filter(Boolean);

function displayName(b) {
  const strip = (s) => String(s || '').replace(/\s+/g, '');
  if (!b.brand_name || strip(b.name).includes(strip(b.brand_name))) return b.name;
  return `${b.brand_name} ${b.name}`;
}

const rankRow = (b, fmt) => ({ name: displayName(b), value: fmt(b.value), isTarget: b.is_target });

function snapshot(report) {
  const self = report.influence.list.find((b) => b.is_target);
  return {
    mention_rate: report.stats.brand_mention_rate,
    top1_mention_rate: report.stats.top1_mention_rate,
    top3_mention_rate: report.stats.top3_mention_rate,
    influence_rank: self?.rank ?? report.overview_daily?.[0]?.influence_rank ?? null,
    conversations: report.influence.total_conversations,
    platform_stats: (report.stats.platform_stats || []).map((p) => ({
      platform_id: p.platform_id,
      platform_name: p.platform_name,
      platform_logo: p.platform_logo,
      brand_mention_rate: p.brand_mention_rate,
    })),
  };
}

function mapDelivery(d) {
  return {
    overview: {
      delivery_citations: d.total_citations,
      citation_rate: d.citation_rate,
      delivery_articles: d.total_articles,
      cited_articles: d.cited_articles,
    },
    platform_totals: {
      total: d.total_citations,
      deepseek: d.ai_citations.deepseek,
      doubao: d.ai_citations.doubao,
      yuanbao: d.ai_citations.yuanbao || 0,
      tongyi: d.ai_citations.tongyi || 0,
      wenxin: d.ai_citations.wenxin,
      kimi: d.ai_citations.kimi,
    },
    top_channels: d.top_channels,
    cited_channels: d.cited_channels || [],
    top10: d.top10.slice(0, 10),
  };
}

const report = {
  meta: {
    label: '2026年11月',
    before_label: '优化前',
    before_source: '数据系统①项目 2026-09-29',
    source_date: '2026-11-25',
    delivery_excel: '1202',
  },
  products: {},
};

let totalConv = 0;
for (const p of products) {
  const nov = loadReport(p.id, 'nov');
  const beforeReport = loadReport(p.id, 'before');
  totalConv += nov.influence.total_conversations || 0;
  const sent = novExtra[p.key].sentiments;
  const before = snapshot(beforeReport);
  if (before.mention_rate == null || before.top1_mention_rate == null || before.top3_mention_rate == null || before.influence_rank == null) {
    throw new Error(`优化前指标不完整: ${p.key}`);
  }

  report.products[p.key] = {
    name: p.name,
    brandMatch: p.brandMatch,
    project_id: p.id,
    before: {
      mention_rate: before.mention_rate,
      top1_mention_rate: before.top1_mention_rate,
      top3_mention_rate: before.top3_mention_rate,
      influence_rank: p.key === 'puwu' ? 3 : before.influence_rank,
    },
    november: snapshot(nov),
    compare: {
      mention_rate: nov.product_rankings.mention_rate.slice(0, 5).map((b) => rankRow(b, pct)),
      top1: nov.product_rankings.top1.slice(0, 5).map((b) => rankRow(b, pct)),
      influence: nov.influence.list.slice(0, 5).map((b) => ({
        name: b.display_name || b.product_name || b.brand_name,
        value: `NO. ${b.rank}`,
        isTarget: !!b.is_target,
      })),
    },
    sentiments: {
      positive: sent.positive_percentage,
      negative: sent.negative_percentage,
      positive_keywords: kw(sent.positive_keywords),
      negative_keywords: kw(sent.negative_keywords),
    },
    entries_by_platform: novExtra[p.key].entries_by_platform,
    entries_all: novExtra[p.key].entries_all,
    delivery: mapDelivery(deliveryRaw[p.key]),
  };
}

report.scope = {
  platforms: 5,
  entries: 30 + 30 + 30,
  conversations: totalConv,
};

writeFileSync('src/data/wuliangyeNovemberReport.json', JSON.stringify(report, null, 2), 'utf8');
console.log(JSON.stringify({
  scope: report.scope,
  products: Object.fromEntries(
    Object.entries(report.products).map(([k, v]) => [
      k,
      {
        before: {
          mention_rate: v.before.mention_rate,
          top1: v.before.top1_mention_rate,
          top3: v.before.top3_mention_rate,
          rank: v.before.influence_rank,
        },
        november: {
          mention_rate: v.november.mention_rate,
          top1: v.november.top1_mention_rate,
          top3: v.november.top3_mention_rate,
          rank: v.november.influence_rank,
          platforms: v.november.platform_stats.map((p) => `${p.platform_name}:${p.brand_mention_rate}`),
        },
        delivery: v.delivery.overview,
        compare: v.compare,
      },
    ])
  ),
}, null, 2));
