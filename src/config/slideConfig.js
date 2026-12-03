import React from 'react';
import Page_CoreDataOverview from '../pages/Page_CoreDataOverview';
import Page_CompetitorAnalysis from '../pages/Page_CompetitorAnalysis';
import Page_CompetitorAnalysis_AI from '../pages/Page_CompetitorAnalysis_AI';
import Page_CompetitorAnalysis_Premium from '../pages/Page_CompetitorAnalysis_Premium';
import Page_ContentDetails from '../pages/Page_ContentDetails';
import Page_ContentDetails_AI from '../pages/Page_ContentDetails_AI';
import Page_ContentDetails_Premium from '../pages/Page_ContentDetails_Premium';
import Page_QueryDataSystemLink from '../pages/Page_QueryDataSystemLink';

// 词条明细：五粮液三产品各 30 词，五端各 2 页、每页 15 条
const PLATFORM_IDS = [1, 2, 4, 5, 6]; // DeepSeek / 豆包 / 文心 / 通义千问 / Kimi

function makeEntryPages(projectId, pageSize) {
  const pages = [];
  for (const platformId of PLATFORM_IDS) {
    for (let pageIndex = 0; pageIndex < 2; pageIndex += 1) {
      pages.push(() =>
        React.createElement(Page_QueryDataSystemLink, {
          projectId,
          platformId,
          pageIndex,
          pageSize,
        })
      );
    }
  }
  return pages;
}

const KeywordPages_Jingdian = makeEntryPages(6960, 15);
const KeywordPages_Puwu = makeEntryPages(6958, 15);
const KeywordPages_Du39 = makeEntryPages(6964, 15);

export const slideConfig = [
  {
    type: 'cover',
    title: '封面',
    backgroundImage: '/proposal-cover/proposal-cover-wuliangye.jpg',
    brand: 'GEO 索引未来',
    subtitle: '五粮液GEO \n 阶段性报告',
    date: 'November 2026',
  },

  {
    type: 'toc',
    title: '报告目录',
    backgroundImage: '',
    menuText: 'MENU',
    brandLabel: 'GEOINDEXFUTURE // 2026',
    serviceGuide: 'GEO DATA REPORT',
  },

  { type: 'chapter', title: '核心数据与竞品分析', subtitle: 'DATA OVERVIEW & COMPETITOR ANALYSIS', backgroundImage: '' },
  { type: 'section', title: '核心数据总览' },
  { type: 'page', title: '核心数据总览', component: Page_CoreDataOverview },
  { type: 'section', title: '竞品分析' },
  { type: 'page', title: '普五八代 竞品分析', component: Page_CompetitorAnalysis_AI },
  { type: 'page', title: '经典五粮液 竞品分析', component: Page_CompetitorAnalysis },
  { type: 'page', title: '39度五粮液 竞品分析', component: Page_CompetitorAnalysis_Premium },

  { type: 'chapter', title: '投放内容与引用明细', subtitle: 'CONTENT DETAILS', backgroundImage: '' },
  { type: 'section', title: '投放渠道与数据明细' },
  { type: 'page', title: '普五八代 投放明细', component: Page_ContentDetails_AI },
  { type: 'page', title: '经典五粮液 投放明细', component: Page_ContentDetails },
  { type: 'page', title: '39度五粮液 投放明细', component: Page_ContentDetails_Premium },

  { type: 'chapter', title: '词条数据明细', subtitle: 'KEYWORD DETAILS', backgroundImage: '' },
  { type: 'section', title: '词条监测明细' },
  { type: 'page', title: '普五八代 词条数据明细', components: KeywordPages_Puwu },
  { type: 'page', title: '经典五粮液 词条数据明细', components: KeywordPages_Jingdian },
  { type: 'page', title: '39度五粮液 词条数据明细', components: KeywordPages_Du39 },
];
