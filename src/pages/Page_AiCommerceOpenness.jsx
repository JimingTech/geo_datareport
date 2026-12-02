import React from 'react';
import { CircleCheck, CircleX } from 'lucide-react';
import { PageTitle } from '../components/ResearchBits';
import './StrategySlides.css';
import './Page_AiCommerceOpenness.css';

const ASSET_ROOT = '/ai-commerce';
const PLATFORM_LOGOS = {
  豆包: '/geo-platforms/doubao.png',
  千问: '/geo-platforms/qwen.png',
  DeepSeek: '/geo-platforms/deepseek.png',
  元宝: '/geo-platforms/yuanbao.png',
};

const PLATFORMS = [
  {
    name: '豆包',
    link: { ok: true, label: '推荐链接', note: '跳抖音商城' },
    card: { ok: true, label: '支持卡片', note: '对话图文卡' },
    shot: 'doubao.png',
  },
  {
    name: '千问',
    link: { ok: true, label: '推荐链接', note: '跳淘宝商城' },
    card: { ok: true, label: '支持卡片', note: '对话图文卡' },
    shot: 'qianwen.png',
  },
  {
    name: '元宝',
    link: { ok: true, label: '推荐链接', note: '跳京东商城' },
    card: { ok: true, label: '支持卡片', note: '对话图文卡' },
    shot: 'yuanbao.png',
  },
  {
    name: 'DeepSeek',
    link: { ok: true, label: '推荐链接', note: '跳京东商城' },
    card: { ok: false, label: '暂不支持', note: '仅文字外链' },
    shot: 'deepseek-otc.png',
  },
];

const ROWS = [
  { type: '商品购买链接', key: 'link' },
  { type: '原生商品卡片', key: 'card' },
];

function PlatformLabel({ name }) {
  return (
    <span className="ai-commerce-platform-label">
      <img src={PLATFORM_LOGOS[name]} alt={`${name} Logo`} width="34" height="34" />
      <span>{name}</span>
    </span>
  );
}

function EvidenceScreenshot({ file, label, size = [1320, 2868] }) {
  return (
    <div className="ai-commerce-evidence" style={{ aspectRatio: `${size[0]} / ${size[1]}` }}>
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${size[0]} ${size[1]}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <title>{label}</title>
        <image href={`${ASSET_ROOT}/${file}`} width={size[0]} height={size[1]} />
      </svg>
    </div>
  );
}

function PhoneScreenshot(props) {
  return (
    <div className="ai-commerce-phone">
      <div className="ai-commerce-phone-screen">
        <EvidenceScreenshot {...props} />
      </div>
      <img className="ai-commerce-phone-frame" src={`${ASSET_ROOT}/iphone-18-pro.png`} alt="" />
    </div>
  );
}

function StatusCell({ ok, label, note }) {
  return (
    <span className="ai-commerce-link-result" data-link-result={ok ? 'yes' : 'no'}>
      {ok ? (
        <CircleCheck className="ai-commerce-status" role="img" aria-label={label} stroke="#16A34A" strokeWidth={2.5} />
      ) : (
        <CircleX className="ai-commerce-status" role="img" aria-label={label} stroke="#DC2626" strokeWidth={2.5} />
      )}
      <strong>{label}</strong>
      <span className="ai-commerce-link-dest">（{note}）</span>
    </span>
  );
}

export default function Page_AiCommerceOpenness() {
  return (
    <div
      data-page="ai-commerce-openness"
      className="strategy-slide w-full h-full flex flex-col px-16 pt-[22px] pb-4 font-sans overflow-hidden"
    >
      <PageTitle title="各家 AI 平台的商品卡开放情况" />

      <div className="ai-commerce-light flex-1 min-h-0">
        <section className="ai-commerce-table-wrap" aria-label="不同 AI 平台电商入口与商品卡对比">
          <table className="ai-commerce-table">
            <colgroup>
              <col className="ai-commerce-category-col" />
              {PLATFORMS.map((platform) => (
                <col key={platform.name} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <th scope="col">开放形式</th>
                {PLATFORMS.map((platform) => (
                  <th scope="col" key={platform.name}>
                    <PlatformLabel name={platform.name} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.type}>
                  <th scope="row">{row.type}</th>
                  {PLATFORMS.map((platform) => (
                    <td key={platform.name}>
                      <StatusCell {...platform[row.key]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="ai-commerce-platforms" aria-label="豆包、千问、元宝、DeepSeek手机端实测截图">
          {PLATFORMS.map((platform) => (
            <figure className="ai-commerce-otc-platform" key={platform.name}>
              <PhoneScreenshot
                file={platform.shot}
                label={`${platform.name}平台商品购买入口实测截图`}
              />
              <figcaption>
                <PlatformLabel name={platform.name} />
              </figcaption>
            </figure>
          ))}
        </section>
      </div>
    </div>
  );
}
