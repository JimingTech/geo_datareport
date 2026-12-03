import React from 'react';

function RankMark({ rank }) {
  if (rank === 1) {
    return <div className="w-10 h-10 rounded-full bg-[#FFD100] text-zinc-900 flex items-center justify-center font-black text-xl shadow-sm">1</div>;
  }
  if (rank === 2) {
    return <div className="w-10 h-10 rounded-full bg-zinc-200 text-zinc-600 flex items-center justify-center font-black text-xl">2</div>;
  }
  if (rank === 3) {
    return <div className="w-10 h-10 rounded-full bg-[#FFC085] text-zinc-800 flex items-center justify-center font-black text-xl shadow-sm">3</div>;
  }
  return <div className="text-zinc-400 font-bold text-[22px] text-center w-10">{rank}</div>;
}

function RankTable({ title, headers, rows }) {
  return (
    <div className="flex flex-col gap-3 h-full min-h-0">
      <h3 className="text-2xl font-extrabold text-zinc-800 tracking-wide pl-1.5 flex items-center gap-2 shrink-0">
        <span className="w-1.5 h-4.5 bg-[#004CE5] rounded-full shadow-[0_0_8px_rgba(0,76,229,0.25)]" />
        {title}
      </h3>
      <div className="flex-1 min-h-0 rounded-2xl border border-zinc-200 bg-white shadow-[0_6px_25px_rgba(0,0,0,0.01)] overflow-hidden flex flex-col px-3 py-2">
        <table className="w-full h-full text-left border-collapse table-fixed">
          <colgroup>
            <col className="w-14" />
            <col />
            <col className="w-[8.25rem]" />
          </colgroup>
          <thead>
            <tr className="border-b border-zinc-200 bg-slate-50/50 h-12">
              <th />
              <th className="px-2 text-lg font-black text-zinc-500">{headers[0]}</th>
              <th className="pr-3 text-lg font-black text-zinc-500 text-right whitespace-nowrap">{headers[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item, idx) => {
              const rank = idx + 1;
              const isBrand = item.isTarget;
              return (
                <tr
                  key={idx}
                  className={`h-[20%] border-b border-zinc-100 last:border-none ${isBrand ? 'bg-[#004CE5]/[0.05]' : ''}`}
                >
                  <td className="align-middle">
                    <div className="flex justify-center">
                      <RankMark rank={rank} />
                    </div>
                  </td>
                  <td className="px-2 align-middle">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`truncate text-[1.28rem] leading-none ${isBrand ? 'font-black text-[#004CE5]' : 'font-bold text-zinc-800'}`}>
                        {item.name}
                      </span>
                      {isBrand && (
                        <span className="shrink-0 px-1.5 py-0.5 text-[0.75rem] leading-none font-bold rounded bg-[#004CE5]/10 text-[#004CE5]">
                          目标产品
                        </span>
                      )}
                    </div>
                  </td>
                  <td className={`pr-3 text-right align-middle text-[1.7rem] leading-none font-black font-['Montserrat',sans-serif] whitespace-nowrap ${isBrand ? 'text-[#004CE5]' : 'text-zinc-700'}`}>
                    {item.value}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function CompetitorBoard({ title, tables, analysis, strategies }) {
  return (
    <div className="w-full h-full flex flex-col px-12 sm:px-16 pt-[22px] pb-8 text-zinc-800 font-sans overflow-hidden">
      <div className="flex items-center shrink-0">
        <div className="w-2 h-10 bg-[#004CE5] rounded-full shadow-[0_0_15px_rgba(0,76,229,0.25)]" />
        <h1 className="text-4xl font-black text-zinc-900 tracking-wider ml-4 flex items-center">
          {title}
          <span className="text-2xl font-bold text-zinc-400 ml-4">（2026年11月）</span>
        </h1>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-3 gap-5 mt-4">
        {tables.map((table) => (
          <RankTable key={table.title} {...table} />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 h-[312px] shrink-0 mt-5">
        <div className="flex flex-col gap-3 h-full min-h-0">
          <h2 className="text-2xl font-black text-zinc-900 flex items-center gap-2 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#004CE5]" />
            潜在竞争分析：
          </h2>
          <div className="flex-1 min-h-0 rounded-2xl bg-[#004CE5]/5 border border-[#004CE5]/20 px-5 py-4 flex flex-col justify-center gap-3">
            {analysis.map((text, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <div className="h-px bg-[#004CE5]/10" />}
                <p className="text-[21px] leading-snug text-zinc-800 font-bold">{text}</p>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 h-full min-h-0">
          <h2 className="text-2xl font-black text-zinc-900 flex items-center gap-2 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#004CE5]" />
            重点优化策略：
          </h2>
          <div className="flex-1 min-h-0 rounded-2xl bg-[#004CE5]/[0.015] border border-[#004CE5]/15 px-5 py-4 flex flex-col justify-center gap-2.5">
            {strategies.map((strat) => (
              <div key={strat.num} className="flex items-start gap-3">
                <span className="text-[#004CE5] font-black text-2xl shrink-0 leading-snug">{strat.num}</span>
                <p className="text-[21px] leading-snug text-zinc-800 font-bold">
                  <span className="text-zinc-900 font-black">{strat.title}：</span>
                  {strat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
