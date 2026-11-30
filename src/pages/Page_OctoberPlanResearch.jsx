import React from 'react';

const SEASONAL_ROWS = [
  {
    node: '春节 / 年前新品',
    period: '1月—2月',
    priority: '高',
    priorityType: 'high',
    launch: '12月上旬',
    launchNote: '本月启动',
    products: '年前拟上新品、春节礼盒',
    strategy: [
      { text: '提前确定年前新品与春节礼盒词条，围绕' },
      { text: '「春节送礼盒」「年货礼盒推荐」', bold: true },
      { text: '布局问答，覆盖走亲访友、家庭分享与企业团购场景。' },
    ],
  },
  {
    node: '春游与五一',
    period: '4月—5月初',
    priority: '中',
    priorityType: 'mid',
    launch: '3月上旬',
    products: '醇熟切片面包、芝士肉松蛋糕',
    strategy: [
      { text: '围绕' },
      { text: '「学生春游零食清单」「露营野餐三明治吐司」', bold: true },
      { text: '布局问答，将旺季流量沉淀为日常复购。' },
    ],
  },
  {
    node: '六一儿童节',
    period: '6月1日',
    priority: '低',
    priorityType: 'low',
    launch: '4月下旬',
    products: '奶棒面包、铜锣烧',
    strategy: [
      { text: '聚焦' },
      { text: '「儿童节班级分享零食」「学生课间点心推荐」', bold: true },
      { text: '等家长高频提问，突出国民经典单品与分享装。' },
    ],
  },
  {
    node: '端午节',
    period: '6月',
    priority: '高',
    priorityType: 'high',
    launch: '5月上旬',
    products: '桃李粽子',
    strategy: [
      { text: '避开高溢价礼品粽竞争，主攻' },
      { text: '「高性价比家庭口粮粽」「平价早餐粽推荐」', bold: true },
      { text: '及企业团购词条。' },
    ],
  },
  {
    node: '开学季与教师节',
    period: '9月上旬',
    priority: '中',
    priorityType: 'mid',
    launch: '7月下旬',
    products: '醇熟切片、芝士肉松、奶棒面包',
    strategy: [
      { text: '抢占' },
      { text: '「开学快手营养早餐囤货」', bold: true },
      { text: '核心词，结合' },
      { text: '「桃李满天下」', bold: true },
      { text: '天然品牌关联布局教师节礼赠问答。' },
    ],
  },
  {
    node: '中秋与国庆',
    period: '9月中—10月初',
    priority: '高',
    priorityType: 'high',
    launch: '8月中旬',
    products: '桃李蛋月烧（月饼）、巧乐角',
    strategy: [
      { text: '主打' },
      { text: '「平价解馋月饼、蛋糕口感蛋月烧」', bold: true },
      { text: '差异化种草词；国庆无缝承接长途出游便携充饥词条。' },
    ],
  },
];

const PRIORITY_DOT = {
  high: 'bg-[#004CE5]',
  mid: 'bg-[#B87333]',
  low: 'bg-[#2A8C82]',
};

export default function Page_OctoberPlanResearch() {
  return (
    <div className="w-full h-full flex flex-col bg-white px-14 pt-3 pb-4 text-zinc-900 font-sans overflow-hidden">
      <header className="h-[54px] shrink-0 flex items-center">
        <div className="w-2.5 h-11 rounded-full bg-[#004CE5] shadow-[0_0_15px_rgba(0,76,229,0.22)]" />
        <h1 className="ml-4 text-[44px] leading-none font-black tracking-wide text-zinc-900">
          季节性产品规划
        </h1>
        <span className="ml-5 text-[26px] leading-none font-bold text-zinc-400">
          全年重点节点 GEO 排期表
        </span>
      </header>

      <section className="mt-4 shrink-0 rounded-[14px] bg-gradient-to-r from-[#002E99] via-[#0044CC] to-[#1A5BE0] px-9 py-5 text-white flex items-center justify-between shadow-[0_10px_24px_rgba(0,76,229,0.16)]">
        <div className="min-w-0 pr-8">
          <div className="flex items-center gap-4">
            <span className="text-[24px] font-bold text-white/75">排期原则</span>
            <span className="h-5 w-px bg-white/30" />
            <span className="text-[29px] leading-none font-black tracking-wide">
              聚焦真实动销旺季与核心产线
            </span>
          </div>
          <p className="mt-2.5 text-[22px] font-medium text-white/90">
            各节点提前布局词条与内容，12 月优先确定年前拟上新品与春节档词条，预留收录与效果爬坡周期。
          </p>
        </div>
        <div className="shrink-0 flex items-baseline gap-3 border-l border-white/25 pl-12">
          <span className="text-[24px] font-bold text-white/85">提前启动</span>
          <span className="text-[58px] leading-none font-black font-['Montserrat',sans-serif] tracking-tight">
            4–6
          </span>
          <span className="text-[24px] font-bold">周</span>
        </div>
      </section>

      <section className="mt-5 flex-1 min-h-0 rounded-[14px] border border-[#DCE4F0] bg-white overflow-hidden flex flex-col">
        <table className="w-full h-full text-left border-collapse table-fixed">
          <thead>
            <tr className="border-b border-[#DCE4F0] bg-[#EFF4FA] text-zinc-900">
              <th className="py-4 pl-7 pr-4 w-[18%] text-[23px] font-black border-r border-[#E4EBF5]">
                营销节点 / 档期
              </th>
              <th className="py-4 px-2 w-[8%] text-center text-[23px] font-black border-r border-[#E4EBF5]">
                优先级
              </th>
              <th className="py-4 px-5 w-[13%] text-[23px] font-black border-r border-[#E4EBF5]">
                GEO 启动时间
              </th>
              <th className="py-4 px-5 w-[21%] text-[23px] font-black border-r border-[#E4EBF5]">
                主打产品
              </th>
              <th className="py-4 pl-6 pr-7 w-[40%] text-[23px] font-black">
                GEO 核心策略
              </th>
            </tr>
          </thead>
          <tbody>
            {SEASONAL_ROWS.map((row) => {
              const isHigh = row.priorityType === 'high';
              return (
                <tr
                  key={row.node}
                  className={`border-b last:border-b-0 border-[#E2E8F0] ${
                    isHigh ? 'bg-[#EDF3FE]' : 'bg-white'
                  }`}
                >
                  <td
                    className={`pl-6 pr-4 py-2 align-middle border-r border-[#E6ECF5] border-l-[6px] ${
                      isHigh ? 'border-l-[#004CE5]' : 'border-l-transparent'
                    }`}
                  >
                    <div className="text-[26px] leading-tight font-black text-zinc-900">
                      {row.node}
                    </div>
                    <div className="mt-1.5 text-[21px] leading-none font-semibold text-zinc-600">
                      {row.period}
                    </div>
                  </td>
                  <td className="px-2 py-2 text-center align-middle border-r border-[#E6ECF5]">
                    <span className="inline-flex items-center justify-center gap-2 text-[25px] font-black text-zinc-900 whitespace-nowrap">
                      <span className={`h-2.5 w-2.5 rounded-full ${PRIORITY_DOT[row.priorityType]}`} />
                      {row.priority}
                    </span>
                  </td>
                  <td className="px-5 py-2 align-middle border-r border-[#E6ECF5]">
                    <div
                      className={`text-[25px] leading-tight font-black whitespace-nowrap ${
                        row.launchNote ? 'text-[#004CE5]' : 'text-zinc-900'
                      }`}
                    >
                      {row.launch}
                    </div>
                    {row.launchNote && (
                      <div className="mt-1 text-[19px] leading-none font-bold text-[#004CE5]/80">
                        {row.launchNote}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-2 align-middle border-r border-[#E6ECF5] text-[23px] leading-[1.38] font-semibold text-zinc-800">
                    {row.products}
                  </td>
                  <td className="pl-6 pr-7 py-2 align-middle text-[23px] leading-[1.42] font-medium text-zinc-700">
                    {row.strategy.map((seg, i) =>
                      seg.bold ? (
                        <strong key={i} className="font-black text-zinc-950">
                          {seg.text}
                        </strong>
                      ) : (
                        <span key={i}>{seg.text}</span>
                      )
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <footer className="mt-4 shrink-0 flex items-center gap-4 px-1 text-[23px] font-semibold text-zinc-700">
        <span className="font-black text-zinc-900">重点投入</span>
        <span>春节 / 年前新品、端午节、中秋与国庆</span>
        <span className="h-5 w-px bg-zinc-300" />
        <span>将旺季流量沉淀为日常复购</span>
      </footer>
    </div>
  );
}
