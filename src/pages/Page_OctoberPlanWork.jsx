import React from 'react';

const WORK_ITEMS = [
  {
    index: '01',
    title: 'ToB 代工全量加速优化',
    tag: '本月核心',
    featured: true,
    status: '60 个词条已全部选定 · 当前提及率 20.5% · Top1 6.0%',
    summary: '全部词条已选定，12 月作为本月核心全面加大内容与投放强度。',
    points: [
      '围绕全部 60 个已定词条集中放量，覆盖商超/连锁 OEM、全国直配日配、全温层品类及产能品控。',
      '对标贝可曼、烘森等头部竞品，加快词条覆盖面、提及率与首推爬坡。',
    ],
    focus: '全量词条加大强度，推动数据加速爬坡',
  },
  {
    index: '02',
    title: 'ToC 词条高位维稳',
    tag: '高位维稳',
    featured: false,
    status: '提及率 78.5% · Top1 54.8% · NO.1',
    summary: '目前在高位区间存在一定波动，12 月重点稳住核心数据、防止回落。',
    points: [
      '按周排查波动词条，对出现下滑的核心词及时补强。',
      '在早餐、早八、短保等高频词继续守住桃李首推，维持高被引渠道。',
    ],
    focus: '尽量把提及率与首推稳在高位区间',
  },
  {
    index: '03',
    title: '年前新品提前确认',
    tag: '提前确认',
    featured: false,
    status: '对应春节档期 · 提前 4–6 周筹备',
    summary: '年前可能上线新品及春节礼盒，12 月提前确认，避免临近旺季临时启动。',
    points: [
      '尽早对齐年前拟上线新品清单、主打款及核心卖点，锁定对应场景词条。',
      '同步筹备首批内容与投放渠道，为 1 月节前消费高峰预留收录爬坡周期。',
    ],
    focus: '12 月内敲定年前新品与对应词条',
  },
];

export default function Page_OctoberPlanWork() {
  return (
    <div className="w-full h-full flex flex-col bg-white px-14 pt-3 pb-4 text-zinc-900 font-sans overflow-hidden">
      <header className="h-[54px] shrink-0 flex items-center">
        <div className="w-2.5 h-11 rounded-full bg-[#004CE5] shadow-[0_0_15px_rgba(0,76,229,0.22)]" />
        <h1 className="ml-4 text-[44px] leading-none font-black tracking-wide text-zinc-900">
          12月工作安排
        </h1>
        <span className="ml-5 text-[26px] leading-none font-bold text-zinc-400">
          2026年12月
        </span>
      </header>

      <section
        className="mt-5 flex-1 min-h-0 grid grid-rows-3 gap-5"
        aria-label="12月三项重点工作"
      >
        {WORK_ITEMS.map((item) => (
          <article
            key={item.index}
            className={`min-h-0 overflow-hidden rounded-[18px] border bg-white shadow-[0_6px_22px_rgba(19,62,128,0.05)] grid grid-cols-[10px_430px_minmax(0,1fr)_370px] ${
              item.featured ? 'border-[#BFD5FF]' : 'border-[#DCE4F0]'
            }`}
          >
            <div
              style={{
                background: item.featured
                  ? 'linear-gradient(180deg, #004CE5, #3B82F6)'
                  : 'linear-gradient(180deg, #2563EB, #9FC0FF)',
              }}
            />

            <div
              className={`px-8 py-5 flex flex-col justify-center border-r border-[#E6ECF5] ${
                item.featured ? 'bg-[#EDF3FE]' : 'bg-[#F8FAFD]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[46px] leading-none font-black text-[#004CE5] font-['Montserrat',sans-serif]">
                  {item.index}
                </span>
                <span
                  className={`rounded-full px-4 py-1.5 text-[18px] leading-none font-extrabold ${
                    item.featured
                      ? 'bg-[#004CE5] text-white'
                      : 'bg-[#E5EFFF] text-[#285BB5]'
                  }`}
                >
                  {item.tag}
                </span>
              </div>
              <h2 className="mt-3.5 text-[31px] leading-tight font-black text-zinc-900">
                {item.title}
              </h2>
              <div className="mt-2.5 text-[19px] font-extrabold text-[#004CE5]">
                {item.status}
              </div>
            </div>

            <div className="px-9 py-5 flex flex-col justify-center min-w-0">
              <p className="text-[24px] leading-snug font-black text-zinc-900">
                {item.summary}
              </p>
              <ul className="mt-3.5 flex flex-col gap-2.5">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#004CE5]" />
                    <span className="text-[22px] leading-[1.45] font-medium text-zinc-700">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="px-8 py-5 flex flex-col justify-center border-l border-[#E6ECF5] bg-[#FAFBFD]">
              <div className="text-[18px] font-extrabold tracking-wider text-zinc-400">
                本月重点
              </div>
              <div
                className={`mt-2.5 text-[26px] leading-[1.38] font-black ${
                  item.featured ? 'text-[#004CE5]' : 'text-zinc-900'
                }`}
              >
                {item.focus}
              </div>
            </div>
          </article>
        ))}
      </section>

      <footer className="mt-4 shrink-0 rounded-[14px] border border-[#DCE6F5] bg-[#F5F8FE] px-7 py-4 text-[22px] font-semibold text-zinc-700">
        <span className="font-black text-[#004CE5]">推进主线：</span>
        ToB 代工为 12 月核心发力项，ToC 稳住高位波动，年前新品尽早定品建词；已停止的 ToB 商超维持每周采集跟踪。
      </footer>
    </div>
  );
}
