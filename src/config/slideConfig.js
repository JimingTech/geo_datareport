import React from 'react';
import Page_CoreDataOverview from '../pages/Page_CoreDataOverview';
import Page_CompetitorAnalysis from '../pages/Page_CompetitorAnalysis';
import Page_ContentDetails from '../pages/Page_ContentDetails';
import Page_CompetitorAnalysis_AI from '../pages/Page_CompetitorAnalysis_AI';
import Page_CompetitorAnalysis_OEM from '../pages/Page_CompetitorAnalysis_OEM';
import Page_QueryDataSystemLink from '../pages/Page_QueryDataSystemLink';
import Page_OctoberPlanWork from '../pages/Page_OctoberPlanWork';
import Page_OctoberPlanResearch from '../pages/Page_OctoberPlanResearch';

const PLATFORM_IDS = [1, 2, 5]; // DeepSeek / 豆包 / 通义千问
const ENTRY_PAGE_SIZE = 15;
const ENTRY_PAGE_COUNT = 4;

function makeEntryPages(productKey) {
  const pages = [];
  for (const platformId of PLATFORM_IDS) {
    for (let pageIndex = 0; pageIndex < ENTRY_PAGE_COUNT; pageIndex += 1) {
      pages.push(() =>
        React.createElement(Page_QueryDataSystemLink, {
          productKey,
          platformId,
          pageIndex,
          pageSize: ENTRY_PAGE_SIZE,
        })
      );
    }
  }
  return pages;
}

const KeywordPages_ToC = makeEntryPages('toc');
const KeywordPages_Retail = makeEntryPages('tob');
const KeywordPages_OEM = makeEntryPages('oem');

export const slideConfig = [
  {
    type: 'cover',
    title: '封面',
    backgroundImage: '/proposal-cover/proposal-cover-new.png',
    brand: 'GEO 索引未来',
    subtitle: '桃李面包GEO \n 阶段性报告',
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

  { type: 'chapter', title: '核心数据与\n竞品分析', subtitle: 'DATA OVERVIEW & COMPETITOR ANALYSIS', backgroundImage: '/' },
  { type: 'section', title: '核心数据总览' },
  { type: 'page', title: '核心数据总览', component: Page_CoreDataOverview },
  { type: 'section', title: '竞品分析' },
  { type: 'page', title: '桃李面包 ToC 竞品分析', component: Page_CompetitorAnalysis },
  { type: 'page', title: '桃李面包 ToB 代工竞品分析', component: Page_CompetitorAnalysis_OEM },
  { type: 'page', title: '桃李面包 ToB 商超竞品分析', component: Page_CompetitorAnalysis_AI },

  { type: 'chapter', title: '投放内容与\n引用明细', subtitle: 'CONTENT DETAILS', backgroundImage: '/proposal-chapters/proposal-chapter-cover-03.jpg' },
  { type: 'section', title: '投放渠道与数据明细' },
  { type: 'page', title: '桃李面包 ToC 投放明细', component: Page_ContentDetails },

  { type: 'chapter', title: '12月工作安排', subtitle: 'DECEMBER WORK PLAN', backgroundImage: '/proposal-chapters/proposal-chapter-cover-03.jpg' },
  { type: 'section', title: '12月工作安排' },
  { type: 'page', title: '12月工作安排', component: Page_OctoberPlanWork },
  { type: 'page', title: '年前新品与季节性产品规划', component: Page_OctoberPlanResearch },

  { type: 'chapter', title: '词条数据明细', subtitle: 'KEYWORD DETAILS', backgroundImage: '/proposal-chapters/proposal-chapter-cover-03.jpg' },
  { type: 'section', title: '桃李面包 ToC 平台明细' },
  { type: 'page', title: 'ToC 词条数据明细', components: KeywordPages_ToC },
  { type: 'section', title: '桃李面包 ToB 代工平台明细' },
  { type: 'page', title: 'ToB 代工词条数据明细', components: KeywordPages_OEM },
  { type: 'section', title: '桃李面包 ToB 商超平台明细' },
  { type: 'page', title: 'ToB 商超词条数据明细', components: KeywordPages_Retail },
];
