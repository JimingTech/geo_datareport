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
        '1. 经典五粮液提及率48.7%、Top1首推率12.7%，综合竞品排名NO.2。飞天茅台提及率42.7%、综合排名NO.1，国窖1573提及率38%、综合排名NO.3。',
        '2. 青花郎提及率32%、综合排名NO.4。文心端提及率30%，是五个平台里最低的，豆包和通义千问都是70%。',
      ]}
      strategies={[
        { num: '01', title: '首推补差', desc: '围绕千元档和高端浓香推荐词条补首推内容，把Top1从12.7%向飞天茅台35.3%靠拢。' },
        { num: '02', title: '守住NO.2', desc: '飞天茅台综合排名NO.1、提及率42.7%，国窖1573提及率38%、综合排名NO.3，经典五粮液需要守住NO.2并拉开差距。' },
        { num: '03', title: '文心补齐', desc: '文心端30%，低于豆包和通义千问的70%，也低于DeepSeek和Kimi的36.7%，需补齐文心端语料。' },
      ]}
    />
  );
}
