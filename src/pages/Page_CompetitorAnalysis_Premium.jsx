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
        '1. 39度五粮液提及率30.7%、Top1首推率9.3%，综合竞品排名NO.2。国窖1573提及率59.3%、Top1 28%、综合排名NO.1。',
        '2. 红盖玻汾Top1 9.3%、综合排名NO.5。豆包端提及率13.3%，是五个平台里最低的，文心端46.7%最高。',
      ]}
      strategies={[
        { num: '01', title: '低度首推', desc: '围绕微醺、低度白酒和酒量浅场景加密内容，把Top1从9.3%向国窖1573的28%靠拢。' },
        { num: '02', title: '国窖与玻汾', desc: '国窖1573提及率59.3%、综合排名NO.1，红盖玻汾Top1 9.3%，补充39度在口感和饮后舒适上的差异内容。' },
        { num: '03', title: '豆包补齐', desc: '豆包端13.3%，低于文心46.7%、Kimi 40%和DeepSeek 33.3%，需补齐该端口低度场景语料。' },
      ]}
    />
  );
}
