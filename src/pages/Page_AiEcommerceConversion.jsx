import React from 'react';
import ecomData from '../data/aiEcommerceConversion.json';
import shoppingGrowth from '../data/aiShoppingGrowth.json';
import { PANEL, PageTitle } from '../components/ResearchBits';
import './StrategySlides.css';
import './Page_AiEcommerceConversion.css';

const platformPresentation = {
  'doubao-douyin': {
    brands: [
      { name: '豆包', logo: 'doubao.png' },
      { name: '抖音商城', logo: 'douyin-mall.jpg', separator: '×' },
    ],
    value: '4.19',
    unit: '亿月活',
    headline: '对话内直购，连接选品、下单与支付',
    description: '双11已将抖音商品卡、专属补贴券及直播间下单支付嵌入对话框，直接承接购买需求。',
  },
  'qianwen-taobao': {
    brands: [
      { name: '千问', logo: 'qianwen.png' },
      { name: '淘宝', logo: 'taobao.png', separator: '×' },
      { name: '闪购', logo: 'taobao-shangou.jpg', separator: '/' },
    ],
    prefix: '6天',
    value: '1.2',
    unit: '亿单',
    headline: 'AI 导购连接淘宝商品与同城闪购',
    description: '淘宝端内 AI 导购月活破 3 亿，连接 40 亿商品库与同城闪购，承接即时购物需求。',
  },
  'yuanbao-meituan': {
    brands: [
      { name: '元宝', logo: 'yuanbao.png' },
      { name: '美团闪购', logo: 'meituan-shangou.ico', separator: '×' },
      { name: '微信', logo: 'wechat.ico', separator: '/' },
    ],
    prefix: '覆盖',
    value: '2,800+',
    unit: '城',
    headline: '本地生活智能体，连接即时配送',
    description: '一句话调用本地生活智能体，联动品牌官方旗舰店闪电仓，实现 30 分钟即时送达。',
  },
};

function DomesticPlatformEvidence() {
  return (
    <section className="ecom-evidence min-w-0 min-h-0 flex flex-col" aria-label="三大应用的关键数据与购买能力">
      <header className="strategy-section-head shrink-0">
        <h2>三大国民级应用，已打通交易入口</h2>
        <p>从 AI 对话，到商品、下单与即时配送，消费链路正在缩短</p>
      </header>

      <div className="ecom-platform-list">
        {ecomData.domesticLoops.map((loop) => {
          const content = platformPresentation[loop.id];
          return (
            <article
              key={loop.id}
              className={`ecom-platform-card${loop.id === 'qianwen-taobao' ? ' ecom-platform-card--source' : ''}`}
              data-platform={loop.id}
              aria-details={loop.id === 'qianwen-taobao' ? 'ecom-qwen-growth' : undefined}
            >
              <div className="ecom-platform-heading">
                <h3 className="ecom-platform-brands" aria-label={loop.platform}>
                  {content.brands.map((brand) => (
                    <React.Fragment key={brand.name}>
                      {brand.separator && <span className="ecom-brand-separator" aria-hidden="true">{brand.separator}</span>}
                      <span className="ecom-brand">
                        <img className="ecom-brand-logo" src={`/brand-logos/${brand.logo}`} alt="" width="36" height="36" />
                        <span>{brand.name}</span>
                      </span>
                    </React.Fragment>
                  ))}
                </h3>
                <div className="ecom-platform-metric" aria-label={loop.metric}>
                  {content.prefix && <span className="ecom-metric-prefix">{content.prefix}</span>}
                  <span className="ecom-metric-value">{content.value}</span>
                  <span className="ecom-metric-unit">{content.unit}</span>
                </div>
              </div>
              <p className="ecom-platform-conclusion">{content.headline}</p>
              <p className="ecom-description">{content.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ShoppingGrowthChart() {
  const [earlier, later] = shoppingGrowth.points;
  const growthPct = Math.round((later.value / earlier.value - 1) * 100);
  const forecast = shoppingGrowth.forecast;
  const forecastValue = Number((later.value + forecast.monthlyNewUsers * forecast.months).toFixed(1));
  const chartPoints = [
    ...shoppingGrowth.points,
    {
      ...forecast,
      value: forecastValue,
      displayValue: `约 ${forecastValue} 亿`,
      isForecast: true,
    },
  ];
  const chartBottom = 350;
  const chartTop = 32;
  const y = (value) => chartBottom - (value / 5) * (chartBottom - chartTop);
  const centers = [170, 375, 580];

  return (
    <section
      id="ecom-qwen-growth"
      className="ecom-growth strategy-column-right min-w-0 min-h-0 border-l border-zinc-200 pl-10 flex flex-col"
      aria-label="千问AI购物累计用户增长与2027年末情景预测"
    >
      <header className="strategy-section-head shrink-0">
        <h2 className="ecom-growth-heading">
          <img src="/brand-logos/qianwen.png" alt="" width="30" height="30" />
          <span>千问公开数据：AI 购物用户持续扩大</span>
        </h2>
        <p>首次体验 AI 购物的累计用户 · 单位：亿人</p>
      </header>
      <figure className="ecom-growth-figure">
        <div className="ecom-growth-summary">
          <div>
            <span>2026 年两次财报披露间</span>
            <p>
              约增加 <strong>1.1 亿人</strong>
            </p>
          </div>
          <div className="ecom-growth-lift">
            <span>约</span> +{growthPct}%
          </div>
        </div>
        <div className="ecom-growth-milestones" aria-label="千问从2025年上线到2026年开放AI购物的产品节点">
          {shoppingGrowth.milestones.map((milestone, index) => (
            <React.Fragment key={milestone.publishedAt}>
              {index > 0 && <span className="ecom-milestone-arrow" aria-hidden="true">→</span>}
              <div className="ecom-growth-milestone">
                <span>{milestone.date}</span>
                <strong>{milestone.label}</strong>
              </div>
            </React.Fragment>
          ))}
        </div>
        <svg className="ecom-growth-chart" viewBox="0 0 720 450" role="img" aria-labelledby="ecom-growth-title ecom-growth-desc">
          <title id="ecom-growth-title">
            千问AI购物累计用户：2026年披露约1.4亿、2.5亿；本方案预测2027年末约{forecastValue}亿
          </title>
          <desc id="ecom-growth-desc">
            两根实色柱为阿里财报披露值：截至2026年2月底约1.4亿，2026年8月披露累计2.5亿。第三根虚线纹理柱为本方案情景预测：以2.5亿为起点，假设此后16个月每月新增1000万人，推算2027年末约{forecastValue}亿，非官方预测。所有柱从零起算，单位为亿人。
          </desc>
          <defs>
            <pattern id="ecom-forecast-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="10" height="10" fill="#eef4ff" />
              <line x1="0" y1="0" x2="0" y2="10" stroke="#bfd1f7" strokeWidth="2" />
            </pattern>
          </defs>
          {[0, 1, 2, 3, 4, 5].map((tick) => (
            <g key={tick}>
              <line
                x1="74"
                x2="680"
                y1={y(tick)}
                y2={y(tick)}
                stroke={tick === 0 ? '#9fb5d2' : '#dbe6f3'}
                strokeWidth={tick === 0 ? 1.8 : 1}
                strokeDasharray={tick === 0 ? undefined : '5 6'}
              />
              <text x="52" y={y(tick) + 7} textAnchor="end" fill="#152b49" fontSize="21">
                {tick}
              </text>
            </g>
          ))}
          {chartPoints.map((point, index) => (
            <g key={point.publishedAt ?? point.targetDate} data-series={point.isForecast ? 'forecast' : 'reported'}>
              <rect
                x={centers[index] - 56}
                y={y(point.value)}
                width="112"
                height={chartBottom - y(point.value)}
                rx="8"
                fill={point.isForecast ? 'url(#ecom-forecast-hatch)' : index === 0 ? '#7ba4f6' : '#004ce5'}
                stroke={point.isForecast ? '#004ce5' : undefined}
                strokeWidth={point.isForecast ? 2 : undefined}
                strokeDasharray={point.isForecast ? '7 5' : undefined}
              />
              <text
                x={centers[index]}
                y={y(point.value) - 24}
                textAnchor="middle"
                fill={index === 0 ? '#152b49' : '#004ce5'}
                fontSize="39"
                fontWeight="700"
              >
                {point.displayValue}
              </text>
              <text x={centers[index]} y="392" textAnchor="middle" fill="#152b49" fontSize="21" fontWeight="600">
                {point.label}
              </text>
            </g>
          ))}
        </svg>
        <figcaption className="ecom-growth-caption">
          <strong>2027年末AI购物用户预测：{forecastValue}亿人</strong>
        </figcaption>
        <p className="ecom-growth-source">
          来源：阿里官方公告
          {shoppingGrowth.milestones.map((milestone) => (
            <a
              key={milestone.publishedAt}
              href={milestone.sourceUrl}
              title={milestone.sourceTitle}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              {milestone.date}
            </a>
          ))}
          <span>；财报</span>
          {shoppingGrowth.points.map((point) => (
            <a
              key={point.publishedAt}
              href={point.sourceUrl}
              title={point.sourceTitle}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              {point.publishedAt.slice(0, 7).replace('-', '.')}
            </a>
          ))}
        </p>
      </figure>
    </section>
  );
}

export default function Page_AiEcommerceConversion() {
  return (
    <div
      data-page="ai-ecommerce-conversion"
      className="strategy-slide ecommerce-slide w-full h-full flex flex-col px-16 pt-[22px] pb-5 font-sans overflow-hidden"
    >
      <PageTitle title="AI 电商正在放量：从“能下单”，走向亿级购物用户" />

      <div className={[PANEL, 'strategy-surface flex-1 min-h-0 grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-10 px-10 py-8'].join(' ')}>
        <DomesticPlatformEvidence />
        <ShoppingGrowthChart />
      </div>

      <footer className="shrink-0 mt-3 text-[17px] leading-7 text-slate-500">
        平台信息来源：QuestMobile（2026.09） · 淘天 / 千问及美团公开披露；AI 购物用户数据来源见图。
      </footer>
    </div>
  );
}
