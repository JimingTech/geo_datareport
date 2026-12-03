import report from '../data/wuliangyeNovemberReport.json';
import CompetitorBoard from '../components/CompetitorBoard';

const data = report.products.jingdian;

export default function Page_CompetitorAnalysis() {
  return (
    <CompetitorBoard
      title="经典五粮液竞品分析"
      tables={[
        { title: '提及率排名', headers: ['产品名称', '提及率'], rows: data.compare.mention_rate },
        { title: 'Top1提及率排名', headers: ['产品名称', 'Top1提及率'], rows: data.compare.top1 },
        { title: '综合竞品排名', headers: ['产品名称', '综合排名'], rows: data.compare.influence },
      ]}
      analysis={[
        '1. 经典五粮液提及率35.3%、Top1首推率3.3%，综合竞品排名NO.5。普五八代提及率64%、综合排名NO.2，飞天茅台提及率56%、综合排名NO.1。',
        '2. 国窖1573提及率46%、综合排名NO.3。文心端提及率16.7%、DeepSeek端20%，是五个平台里最低的。',
      ]}
      strategies={[
        { num: '01', title: '首推补差', desc: '围绕千元档和高端浓香推荐词条补首推内容，把Top1从3.3%向飞天茅台42%靠拢。' },
        { num: '02', title: '同品牌切开', desc: '普五八代在本品词条里提及率64%、综合排名NO.2，经典五粮液需要和普五的推荐场景切开。' },
        { num: '03', title: '文心与DeepSeek', desc: '文心端16.7%、DeepSeek端20%，低于豆包56.7%和通义千问43.3%，需补齐这两个端口的语料。' },
      ]}
    />
  );
}
