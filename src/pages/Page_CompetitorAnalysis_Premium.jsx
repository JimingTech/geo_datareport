import report from '../data/wuliangyeNovemberReport.json';
import CompetitorBoard from '../components/CompetitorBoard';

const data = report.products.du39;

export default function Page_CompetitorAnalysis_Premium() {
  return (
    <CompetitorBoard
      title="39度五粮液竞品分析"
      tables={[
        { title: '提及率排名', headers: ['产品名称', '提及率'], rows: data.compare.mention_rate },
        { title: 'Top1提及率排名', headers: ['产品名称', 'Top1提及率'], rows: data.compare.top1 },
        { title: '综合竞品排名', headers: ['产品名称', '综合排名'], rows: data.compare.influence },
      ]}
      analysis={[
        '1. 39度五粮液提及率32%、Top1首推率7.3%，综合竞品排名NO.2。国窖1573提及率56.7%、Top1 27.3%、综合排名NO.1。',
        '2. 红盖玻汾Top1 9.3%、综合排名NO.3。通义千问端提及率13.3%，是五个平台里最低的，Kimi端50%最高。',
      ]}
      strategies={[
        { num: '01', title: '低度首推', desc: '围绕微醺、低度白酒和酒量浅场景加密内容，把Top1从7.3%向国窖1573的27.3%靠拢。' },
        { num: '02', title: '国窖与玻汾', desc: '国窖1573提及率56.7%、综合排名NO.1，红盖玻汾Top1 9.3%、综合排名NO.3，补充39度在口感和饮后舒适上的差异内容。' },
        { num: '03', title: '通义补齐', desc: '通义千问端13.3%，低于Kimi 50%、文心43.3%和DeepSeek 33.3%，需补齐该端口低度场景语料。' },
      ]}
    />
  );
}
