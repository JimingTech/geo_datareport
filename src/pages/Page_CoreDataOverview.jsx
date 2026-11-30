import React from 'react';
import report from '../data/taoliSeptemberReport.json';

const { products, scope, meta } = report;
const oem = products.oem;

function fmtPct(v) {
  if (v === null || v === undefined || v === '') return '—';
  return `${Number(v).toFixed(1)}%`;
}

function fmtRank(v) {
  if (v === null || v === undefined || v === '') return '—';
  return `NO. ${v}`;
}

const ACTIVE_ROWS = [
  {
    name: '桃李面包 ToC',
    earlier: products.toc.before,
    later: products.toc.september,
  },
  {
    name: oem.name,
    earlier: oem.before,
    later: oem.current,
  },
];

const RETAIL_ROWS = [
  {
    name: '桃李面包 ToB 商超',
    earlier: products.tob.before,
    later: products.tob.september,
  },
];

function MetricTable({ rows, leftLabel, rightLabel, muted = false }) {
  const headerColors = muted
    ? ['bg-zinc-700', 'bg-slate-600', 'bg-slate-600/95', 'bg-slate-500', 'bg-slate-500/90']
    : ['bg-zinc-800', 'bg-[#004CE5]', 'bg-[#1459E8]', 'bg-[#2366F4]', 'bg-[#2E75FF]'];
  const subTextColor = muted ? 'text-slate-600' : 'text-[#004CE5]';
  const dividerColor = muted ? 'border-slate-300' : 'border-[#004CE5]/15';
  const rowHeight = muted ? 'h-[64px]' : 'h-[68px]';

  return (
    <div className={`rounded-2xl border ${muted ? 'border-zinc-300/90' : 'border-zinc-300'} bg-white shadow-[0_4px_30px_rgba(0,0,0,0.015)] overflow-hidden shrink-0`}>
      <table className="w-full text-left border-collapse table-fixed">
        <thead>
          <tr className="text-white">
            <th rowSpan={2} className={`px-5 text-2xl font-black text-center align-middle w-[20%] ${headerColors[0]} border-r border-white/10`}>产品</th>
            <th colSpan={2} className={`h-[44px] px-4 text-2xl font-black text-center border-l border-white/10 ${headerColors[1]}`}>提及率</th>
            <th colSpan={2} className={`h-[44px] px-4 text-2xl font-black text-center border-l border-white/10 ${headerColors[2]}`}>Top1提及率</th>
            <th colSpan={2} className={`h-[44px] px-4 text-2xl font-black text-center border-l border-white/10 ${headerColors[3]}`}>Top3提及率</th>
            <th colSpan={2} className={`h-[44px] px-4 text-2xl font-black text-center border-l border-white/10 ${headerColors[4]}`}>综合竞品排名</th>
          </tr>
          <tr className={`bg-slate-50/80 border-b border-zinc-200 ${subTextColor} font-black text-[1.1rem]`}>
            {[0, 1, 2, 3].map((idx) => (
              <React.Fragment key={idx}>
                <th className="h-[38px] px-1 text-center border-l border-zinc-200 w-[10%] whitespace-nowrap">{leftLabel}</th>
                <th className={`h-[38px] px-1 text-center border-l border-zinc-200 ${idx < 3 ? `border-r-2 ${dividerColor}` : ''} w-[10%] whitespace-nowrap`}>{rightLabel}</th>
              </React.Fragment>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b last:border-b-0 border-zinc-200 bg-white">
              <td className={`${rowHeight} px-4 border-r border-zinc-200 bg-slate-50/15 text-center align-middle font-black text-[1.4rem] text-zinc-800 whitespace-nowrap`}>
                {row.name}
              </td>
              <td className={`${rowHeight} px-2 text-center border-r border-zinc-200 text-[1.85rem] leading-none font-bold text-zinc-900 font-['Montserrat',sans-serif]`}>{fmtPct(row.earlier.mention_rate)}</td>
              <td className={`${rowHeight} px-2 text-center border-r-2 ${dividerColor} text-[1.85rem] leading-none font-bold text-zinc-900 font-['Montserrat',sans-serif]`}>{fmtPct(row.later.mention_rate)}</td>
              <td className={`${rowHeight} px-2 text-center border-r border-zinc-200 text-[1.85rem] leading-none font-bold text-zinc-900 font-['Montserrat',sans-serif]`}>{fmtPct(row.earlier.top1_mention_rate)}</td>
              <td className={`${rowHeight} px-2 text-center border-r-2 ${dividerColor} text-[1.85rem] leading-none font-bold text-zinc-900 font-['Montserrat',sans-serif]`}>{fmtPct(row.later.top1_mention_rate)}</td>
              <td className={`${rowHeight} px-2 text-center border-r border-zinc-200 text-[1.85rem] leading-none font-bold text-zinc-900 font-['Montserrat',sans-serif]`}>{fmtPct(row.earlier.top3_mention_rate)}</td>
              <td className={`${rowHeight} px-2 text-center border-r-2 ${dividerColor} text-[1.85rem] leading-none font-bold text-zinc-900 font-['Montserrat',sans-serif]`}>{fmtPct(row.later.top3_mention_rate)}</td>
              <td className={`${rowHeight} px-2 text-center border-r border-zinc-200 text-[1.85rem] leading-none font-bold text-zinc-900 font-['Montserrat',sans-serif]`}>{fmtRank(row.earlier.influence_rank)}</td>
              <td className={`${rowHeight} px-2 text-center text-[1.85rem] leading-none font-bold text-zinc-900 font-['Montserrat',sans-serif]`}>{fmtRank(row.later.influence_rank)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page_CoreDataOverview() {
  return (
    <div className="w-full h-full flex flex-col justify-between px-14 pt-6 pb-6 text-zinc-800 font-sans overflow-hidden">
      <div className="flex items-center shrink-0">
        <div className="w-2 h-10 bg-[#004CE5] rounded-full shadow-[0_0_15px_rgba(0,76,229,0.25)]" />
        <h1 className="text-4xl font-black text-zinc-900 tracking-wider ml-4 leading-none">
          核心数据总览 <span className="text-2xl font-bold text-zinc-400 ml-4">（{meta.label}）</span>
        </h1>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-slate-50/40 py-2.5 px-6 shrink-0">
        <p className="text-[1.24rem] leading-normal text-zinc-500 font-bold">
          本次监测周期共计 <span className="font-['Montserrat',sans-serif] text-[#004CE5] font-black">{scope.calendar_days}</span> 天，覆盖 <span className="font-['Montserrat',sans-serif] text-[#004CE5] font-black">{scope.platforms}</span> 个核心AI平台，针对 <span className="font-['Montserrat',sans-serif] text-[#004CE5] font-black">{scope.entries}</span> 个重点监测词条进行累计查询 <span className="font-['Montserrat',sans-serif] text-[#004CE5] font-black">{scope.conversations.toLocaleString()}</span> 次，追踪引用文章共计 <span className="font-['Montserrat',sans-serif] text-[#004CE5] font-black">{scope.articles.toLocaleString()}</span> 篇、累计引用 <span className="font-['Montserrat',sans-serif] text-[#004CE5] font-black">{scope.citations.toLocaleString()}</span> 次。
        </p>
      </div>

      <div className="flex flex-col gap-3 shrink-0">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5 pl-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#004CE5]" />
            <span className="text-[1.15rem] font-black text-zinc-900 tracking-wide">持续优化项目</span>
            <span className="text-sm font-bold text-[#004CE5] bg-[#004CE5]/10 px-2.5 py-0.5 rounded-full">ToC · ToB 代工</span>
          </div>
          <MetricTable rows={ACTIVE_ROWS} leftLabel="上期/优化前" rightLabel="11月" />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5 pl-1">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
            <span className="text-[1.15rem] font-black text-zinc-700 tracking-wide">已停止优化项目</span>
            <span className="text-sm font-bold text-slate-600 bg-slate-200/70 px-2.5 py-0.5 rounded-full">ToB 商超 · 每周采集跟踪</span>
          </div>
          <MetricTable rows={RETAIL_ROWS} leftLabel={meta.before_label} rightLabel={meta.september_label} muted />
        </div>
      </div>

      <div className="rounded-xl border border-[#004CE5]/20 bg-[#004CE5]/[0.04] px-6 py-2.5 shrink-0 flex items-center gap-5">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-1.5 h-7 bg-[#004CE5] rounded-full shadow-[0_0_10px_rgba(0,76,229,0.25)]" />
          <h3 className="text-[1.35rem] font-black text-[#004CE5] tracking-wider whitespace-nowrap">高位波动属正常现象</h3>
        </div>
        <div className="w-px h-9 bg-[#004CE5]/15 shrink-0" />
        <p className="text-[19px] leading-snug text-zinc-700 font-bold min-w-0">
          当前各项指标已接近优化上限，在高位区间内出现约 10% 以内的月度上下波动属于正常现象，并不代表 GEO 优化效果下降，整体优化成效仍保持稳定。
        </p>
      </div>

      <div className="grid grid-cols-12 gap-4 shrink-0">
        <div className="col-span-7 rounded-2xl border border-[#004CE5]/15 bg-[#F5F8FF] px-6 py-3.5 flex flex-col justify-center">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#004CE5]" />
            <h3 className="text-[1.35rem] font-black text-zinc-900 tracking-wider leading-none">持续优化项目总结</h3>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="text-[18.5px] leading-[1.45] text-zinc-700 font-bold">
              <span className="text-zinc-900 font-black">ToC：</span>
              提及率稳居 78.5% 高位，Top1 由 51.1% 升至 54.8%，Top3 由 52.8% 升至 63.2%，综合竞品排名稳守 NO.1。
            </p>
            <p className="text-[18.5px] leading-[1.45] text-zinc-700 font-bold">
              <span className="text-zinc-900 font-black">ToB 代工：</span>
              近期刚开始投放，提及率由优化前（11月18日）17.8% 升至 20.5%，Top1 由 4.4% 升至 6.0%。项目尚在起步爬坡阶段，暂不能反映最终成效。
            </p>
          </div>
        </div>

        <div className="col-span-5 rounded-2xl border border-zinc-200 bg-slate-50/70 px-6 py-3.5 flex flex-col justify-center">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
            <h3 className="text-[1.35rem] font-black text-zinc-800 tracking-wider leading-none">ToB 商超跟踪说明</h3>
          </div>
          <p className="text-[18.5px] leading-[1.5] text-zinc-600 font-bold">
            已完成优化并停止，现为每周采集。提及率由 93.9% 回落至 80.6%，Top1 由 82.2% 回落至 71.1%，综合竞品排名仍稳居 NO.1，停止优化后出现回落。
          </p>
        </div>
      </div>
    </div>
  );
}
