# -*- coding: utf-8 -*-
"""
投放明细构建脚本：
从庞洛邮轮投放文章统计_1124.xlsx 生成 pangluoDelivery.json
已按要求剔除 5 条已删除的抖音视频。
全网总投放量按客户内容执行表记为 42 篇；引用明细仍按统计表汇总。
"""
import json
from datetime import datetime, date
from pathlib import Path
import openpyxl

ROOT = Path(__file__).resolve().parent.parent
XLSX = Path(r"e:\02GEO\4.结果汇报\11.25\11月投放文章\11月投放文章\庞洛邮轮-优化词(中位数)_投放文章统计_1124.xlsx")

DOMAIN_NAMES = {
    "meipian.cn": "美篇",
    "zhihu.com": "知乎",
    "mp.weixin.qq.com": "微信公众号",
    "k.sina.com.cn": "新浪新闻",
    "toutiao.com": "今日头条",
    "douyin.com": "抖音",
    "v.douyin.com": "抖音",
    "sohu.com": "搜狐",
    "baijiahao.baidu.com": "百家号",
}

# 用户已删除的 5 条抖音视频
DELETED_URLS = {
    "https://www.douyin.com/video/7705380101396003569",
    "https://www.douyin.com/video/7705407546634767867",
    "https://www.douyin.com/video/7705980510879721896",
    "https://www.douyin.com/video/7704931758430020282",
    "https://www.douyin.com/video/7706047865818205455",
}

def as_date(value):
    if isinstance(value, (datetime, date)):
        return value.strftime("%Y-%m-%d")
    return str(value or "").strip()[:10]

def main():
    wb = openpyxl.load_workbook(XLSX, data_only=True)
    overview = wb["数据概览"]
    detail = wb["文章引用明细"]

    def cell(row, col):
        return overview.cell(row, col).value

    # Parse detail sheet
    raw_rows = []
    for record in detail.iter_rows(min_row=2, values_only=True):
        if record[0] in (None, ""):
            continue
        try:
            int(record[0])
        except (TypeError, ValueError):
            continue
        raw_rows.append(record)

    # 过滤掉已删除的 5 篇抖音视频
    rows = [r for r in raw_rows if str(r[11] or "").strip() not in DELETED_URLS]
    
    # 按总引用数降序、发布日期降序排序
    rows.sort(key=lambda r: (int(r[5] or 0), as_date(r[4])), reverse=True)

    # 引用明细行数与客户内容执行表篇数分开：页面「全网总投放量」用执行表篇数。
    delivery_articles = 42
    cited_rows = [r for r in rows if str(r[10]).strip() == "是"]
    cited_articles = len(cited_rows)
    delivery_citations = sum(int(r[5] or 0) for r in rows)
    total_conversations = int(cell(6, 2))
    total_citation_records = int(cell(6, 5))

    print(f"Delivery articles: {delivery_articles} (excluded {len(raw_rows) - len(rows)} deleted videos)")
    print(f"Cited articles: {cited_articles} ({cited_articles/delivery_articles*100:.1f}%)")
    print(f"Delivery citations: {delivery_citations}")

    def total(idx):
        return sum(int(r[idx] or 0) for r in rows)

    platform_totals = {
        "total": delivery_citations,
        "deepseek": total(6),
        "doubao": total(7),
        "yuanbao": total(8),
        "qwen": total(9),
    }
    print("Platform totals:", platform_totals)

    # Top 10 articles (基于过滤后重新排名的 top10)
    top10 = []
    for rank, r in enumerate(rows[:10], 1):
        top10.append({
            "rank": rank,
            "title": str(r[1] or ""),
            "platform": str(r[2] or ""),
            "domain": str(r[3] or ""),
            "date": as_date(r[4]),
            "total": int(r[5] or 0),
            "deepseek": int(r[6] or 0),
            "doubao": int(r[7] or 0),
            "yuanbao": int(r[8] or 0),
            "qwen": int(r[9] or 0),
            "isCited": str(r[10] or "否"),
            "url": str(r[11] or ""),
        })

    # Domain / channel stats
    grouped = {}
    for r in rows:
        channel_name = str(r[2] or DOMAIN_NAMES.get(str(r[3]), str(r[3])))
        acc = grouped.setdefault(channel_name, {"channel": channel_name, "articles": 0, "cited": 0, "citations": 0})
        acc["articles"] += 1
        if str(r[10]).strip() == "是":
            acc["cited"] += 1
        acc["citations"] += int(r[5] or 0)

    domain_stats = sorted(
        grouped.values(),
        key=lambda d: (d["citations"], d["cited"], d["articles"]),
        reverse=True,
    )

    out = {
        "source": XLSX.name,
        "generated_at": "2026-11-24",
        "overview": {
            "delivery_articles": delivery_articles,
            "cited_articles": cited_articles,
            "cited_rate": round(cited_articles / delivery_articles * 100, 1) if delivery_articles else 0,
            "delivery_citations": delivery_citations,
            "total_conversations": total_conversations,
            "total_citation_records": total_citation_records,
        },
        "platform_totals": platform_totals,
        "top10": top10,
        "domain_stats": domain_stats,
    }

    out_path = ROOT / "src" / "data" / "pangluoDelivery.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print("Saved to", out_path)

if __name__ == "__main__":
    main()
