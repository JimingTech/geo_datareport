import report from '../data/wuliangyeNovemberReport.json';
import CompetitorBoard from '../components/CompetitorBoard';

const data = report.products.puwu;

export default function Page_CompetitorAnalysis_AI() {
  return (
    <CompetitorBoard
      title="普五八代竞品分析"
      tables={[
        { title: '提及率排名', headers: ['产品名称', '提及率'], rows: data.compare.mention_rate },
        { title: 'Top1提及率排名', headers: ['产品名称', 'Top1提及率'], rows: data.compare.top1 },
        { title: '综合竞品排名', headers: ['产品名称', '综合排名'], rows: data.compare.influence },
      ]}
      analysis={[
        '1. 普五八代提及率75.3%，综合竞品排名稳居NO.1，领先水晶剑（54%）21.3个点。',
        '2. Top1首推率9.3%，仍落后飞天茅台20%；文心端提及率53.3%，是五个平台里最低的。',
      ]}
      strategies={[
        { num: '01', title: '首推抬升', desc: '加密商务宴请与纯粮工艺内容，把Top1从9.3%向飞天茅台20%靠拢。' },
        { num: '02', title: '水晶剑防御', desc: '水晶剑提及率54%、综合排名NO.3，泸州老窖提及率52%，补充宴请场景对比，守住75.3%的提及率。' },
        { num: '03', title: '文心补齐', desc: '文心端53.3%，低于豆包93.3%、DeepSeek 86.7%、通义千问73.3%和Kimi 70%，需补齐该端口语料。' },
      ]}
    />
  );
}
