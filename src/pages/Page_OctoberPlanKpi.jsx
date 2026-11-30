import React from 'react';
import { Factory, ShieldCheck } from 'lucide-react';

const OEM_SCENES = [
  {
    index: '01',
    title: '商超与连锁渠道 OEM',
    keywords: '大型商超、便利店多门店、连锁餐饮/酒店、自有品牌贴牌与定制',
    action: '强化沃尔玛「沃集鲜」、永辉 YH 等商超代工背书，覆盖包装与指定配方定制词条。',
  },
  {
    index: '02',
    title: '全国直配与区域供货',
    keywords: '全国供货、就近生产日配、商超高频补货、华南/江浙沪/华东代工',
    action: '突出 20+ 座生产基地全国布局与短保日配网络，建立区域履约与高频补货认知。',
  },
  {
    index: '03',
    title: '全温层与核心品类代工',
    keywords: '短保面包/吐司/蛋糕、冷藏与冷冻烘焙、全温层及中西式糕点',
    action: '按细分品类补齐代工问答内容，全面承接 4 大温层及主流烘焙品类代工词条。',
  },
  {
    index: '04',
    title: '产能规模与严格品控',
    keywords: '自动化产线、批量生产、原料审核、批次稳定、保质期与资质齐全',
    action: '量化呈现自动化产线、品控检验与 200 袋起订能力，定向对标贝可曼与烘森。',
  },
];

const TOC_ACTIONS = [
  {
    index: '01',
    title: '周度排查波动词条',
    desc: '持续监测 DeepSeek、豆包、通义千问三端 60 个核心词条，对出现小幅下滑的词条第一时间定向补强。',
  },
  {
    index: '02',
    title: '守住早餐与短保首推',
    desc: '11 月 Top1 升至 57.8%（+6.7pp）、Top3 升至 63.3%（+10.5pp），继续在同台推荐里明确首选桃李，拉开与曼可顿（43.9%）、豪士（42.8%）的身位。',
  },
  {
    index: '03',
    title: '精选高被引渠道维持效率',
    desc: '高位区间 10% 以内月度波动属正常现象；12 月不盲目铺量，集中维护收录稳定、引用频次高的垂直信源。',
  },
];

export default function Page_OctoberPlanKpi() {
  return (
    <div className="w-full h-full flex flex-col px-14 pt-4 pb-4 text-zinc-900 font-sans overflow-hidden">
      <header className="h-[64px] shrink-0 flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-2.5 h-11 rounded-full bg-[#004CE5] shadow-[0_0_15px_rgba(0,76,229,0.25)]" />
          <h1 className="ml-4 text-[2.75rem] leading-none font-black tracking-wide">
            双线优化推进重点
            <span className="ml-4 text-[1.55rem] font-bold text-zinc-400">（ToB 代工全量攻坚 · ToC 高位维稳）</span>
          </h1>
        </div>
        <div className="rounded-full border border-[#C8D9FF] bg-[#EEF4FF] px-6 py-2.5 text-[1.2rem] leading-none font-black text-[#004CE5]">
          12月核心执行拆解
        </div>
      </header>

      <main className="mt-4 flex-1 min-h-0 grid grid-cols-[minmax(0,1.24fr)_minmax(0,0.86fr)] gap-6">
        {/* Left: ToB OEM Core Push */}
        <section
          className="min-h-0 rounded-[26px] border-2 border-[#004CE5]/25 bg-gradient-to-b from-[#F5F9FF] to-white p-7 shadow-[0_12px_34px_rgba(0,76,229,0.08)] flex flex-col"
          aria-label="ToB代工全量词条加速优化"
        >
          <div className="flex items-start justify-between shrink-0">
            <div>
              <div className="flex items-center gap-2.5 text-[0.92rem] font-extrabold tracking-[0.18em] text-[#004CE5] font-['Montserrat',sans-serif]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#004CE5]" />
                01 / TOB OEM · 本月核心
              </div>
              <h2 className="mt-2 text-[2.15rem] leading-tight font-black text-[#0F264C]">
                ToB 代工：60 个已定词条全面加大优化强度
              </h2>
            </div>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#004CE5] text-white shadow-[0_8px_20px_rgba(0,76,229,0.22)]">
              <Factory size={28} strokeWidth={2} />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-2xl border border-[#D4E3FA] bg-white px-5 py-3">
              <div className="text-[0.9rem] font-bold text-zinc-500">监测词条范围</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[2.1rem] leading-none font-black text-[#004CE5] font-['Montserrat',sans-serif]">60</span>
                <span className="text-[1rem] font-extrabold text-zinc-600">个已全部选定</span>
              </div>
            </div>
            <div className="rounded-2xl border border-[#D4E3FA] bg-white px-5 py-3">
              <div className="text-[0.9rem] font-bold text-zinc-500">当前爬坡起点（11.30）</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[2.1rem] leading-none font-black text-[#004CE5] font-['Montserrat',sans-serif]">20.0%</span>
                <span className="text-[0.95rem] font-extrabold text-zinc-500">优化前 17.8%</span>
              </div>
            </div>
            <div className="rounded-2xl border border-[#D4E3FA] bg-white px-5 py-3">
              <div className="text-[0.9rem] font-bold text-zinc-500">词条曝光覆盖</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[2.1rem] leading-none font-black text-[#004CE5] font-['Montserrat',sans-serif]">30 / 60</span>
                <span className="text-[0.95rem] font-extrabold text-zinc-500">尚有半数待突破</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 shrink-0">
            <span className="text-[1rem] font-extrabold tracking-[0.12em] text-[#004CE5]">四大词条攻坚场景</span>
            <span className="h-px flex-1 bg-[#D2E2FA]" />
          </div>

          <div className="mt-3 flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-4">
            {OEM_SCENES.map((scene) => (
              <div
                key={scene.index}
                className="min-h-0 rounded-2xl border border-[#DFEAFA] bg-white px-6 py-5 flex flex-col justify-center gap-3 shadow-[0_4px_16px_rgba(19,62,128,0.035)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[1.1rem] font-black text-[#004CE5] font-['Montserrat',sans-serif]">
                      {scene.index}
                    </span>
                    <span className="h-1.5 w-8 rounded-full bg-[#DCE9FF]" />
                  </div>
                  <h3 className="mt-2 text-[1.55rem] leading-tight font-black text-zinc-900">
                    {scene.title}
                  </h3>
                  <div className="mt-2 text-[1.06rem] leading-snug font-bold text-[#3563B8]">
                    词向：{scene.keywords}
                  </div>
                </div>
                <p className="text-[1.14rem] leading-[1.48] font-semibold text-zinc-600">
                  {scene.action}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Right: ToC High-Level Stability */}
        <section
          className="min-h-0 rounded-[26px] border border-[#DCE6F5] bg-white p-7 shadow-[0_12px_34px_rgba(19,62,128,0.05)] flex flex-col"
          aria-label="ToC词条高位维稳"
        >
          <div className="flex items-start justify-between shrink-0">
            <div>
              <div className="flex items-center gap-2.5 text-[0.92rem] font-extrabold tracking-[0.18em] text-[#2465E8] font-['Montserrat',sans-serif]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2465E8]" />
                02 / TOC STABILITY · 高位守盘
              </div>
              <h2 className="mt-2 text-[2.15rem] leading-tight font-black text-[#0F264C]">
                ToC 存量：应对波动，稳住高位
              </h2>
            </div>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EDF4FF] text-[#004CE5]">
              <ShieldCheck size={28} strokeWidth={2} />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-2xl border border-[#E3ECF7] bg-[#F7FAFE] px-4 py-3 text-center">
              <div className="text-[0.88rem] font-bold text-zinc-500">11月提及率</div>
              <div className="mt-1 text-[1.95rem] leading-none font-black text-[#004CE5] font-['Montserrat',sans-serif]">
                80.6%
              </div>
              <div className="mt-1 text-[0.84rem] font-bold text-zinc-400">10月 82.8%</div>
            </div>
            <div className="rounded-2xl border border-[#E3ECF7] bg-[#F7FAFE] px-4 py-3 text-center">
              <div className="text-[0.88rem] font-bold text-zinc-500">11月 Top1</div>
              <div className="mt-1 text-[1.95rem] leading-none font-black text-[#004CE5] font-['Montserrat',sans-serif]">
                57.8%
              </div>
              <div className="mt-1 text-[0.84rem] font-bold text-[#004CE5]">较10月 +6.7pp</div>
            </div>
            <div className="rounded-2xl border border-[#E3ECF7] bg-[#F7FAFE] px-4 py-3 text-center">
              <div className="text-[0.88rem] font-bold text-zinc-500">综合竞品排名</div>
              <div className="mt-1 text-[1.95rem] leading-none font-black text-[#004CE5] font-['Montserrat',sans-serif]">
                NO.1
              </div>
              <div className="mt-1 text-[0.84rem] font-bold text-zinc-400">Top3 63.3%（+10.5pp）</div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 shrink-0">
            <span className="text-[1rem] font-extrabold tracking-[0.12em] text-zinc-500">12月三项维稳动作</span>
            <span className="h-px flex-1 bg-[#E4ECF7]" />
          </div>

          <div className="mt-3 flex-1 min-h-0 flex flex-col justify-between gap-3">
            {TOC_ACTIONS.map((item) => (
              <div
                key={item.index}
                className="flex-1 min-h-0 rounded-2xl border border-[#E4ECF7] bg-[#F8FAFE] px-5 py-4 flex items-start gap-4"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#004CE5] text-[1rem] font-black text-white font-['Montserrat',sans-serif]">
                  {item.index}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.35rem] leading-snug font-black text-zinc-900">{item.title}</h3>
                  <p className="mt-1.5 text-[1.06rem] leading-[1.45] font-semibold text-zinc-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 shrink-0 rounded-2xl border border-[#DAE6FA] bg-[#F1F6FF] px-5 py-3.5">
            <div className="text-[0.88rem] font-extrabold tracking-[0.12em] text-[#004CE5]">维稳原则</div>
            <p className="mt-1 text-[1.15rem] leading-snug font-black text-[#102B57]">
              以精准修复波动词条为主，把高位数据与首推优势稳住
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
