# -*- coding: utf-8 -*-
"""解析五粮液三产品的投放文章统计 Excel。列按表头识别，避免文心/通义千问错位。

用法:
    python scripts/parse_delivery_excel.py
"""
import json
from pathlib import Path

import openpyxl

BASE = Path(r"h:\xwechat_files\wxid_5rplw0vtshy722_0461\msg\file\2026-12")
ROOT = Path(__file__).resolve().parent.parent

FILES = {
    "jingdian": "经典五粮液(中位数)_投放文章统计_截止_1202.xlsx",
    "puwu": "五粮液普五八代(中位数)_投放文章统计_截止_1202.xlsx",
    "du39": "39度五粮液(中位数)_投放文章统计_截止_1202.xlsx",
}

CHANNEL_PREFIXES = [
    "什么值得买",
    "百家号",
    "网易号",
    "网易",
    "新浪",
    "搜狐",
    "知乎",
    "酒排名",
    "今日头条",
    "抖音",
    "凤凰网",
]

DOMAIN_NAMES = {
    "post.smzdm.com": "什么值得买",
    "baijiahao.baidu.com": "百家号",
    "haokan.baidu.com": "好看视频",
    "163.com": "网易",
    "k.sina.com.cn": "新浪",
    "sina.com.cn": "新浪",
    "sohu.com": "搜狐",
    "zhihu.com": "知乎",
    "jiupaiming.com": "酒排名",
    "toutiao.com": "今日头条",
    "ifeng.com": "凤凰网",
}


def short_platform(platform) -> str:
    platform = str(platform or "").strip()
    for prefix in CHANNEL_PREFIXES:
        if platform.startswith(prefix):
            return prefix
    for domain, name in DOMAIN_NAMES.items():
        if platform.endswith(domain):
            return name
    return platform.split("(")[0].split("（")[0]


def header_col(headers, *needles):
    for i, header in enumerate(headers, start=1):
        text = str(header or "").lower()
        if all(n.lower() in text for n in needles):
            return i
    return None


def cell_int(ws, row, col):
    if not col:
        return 0
    return int(ws.cell(row, col).value or 0)


def parse_file(path: Path):
    wb = openpyxl.load_workbook(path, data_only=True)
    ov = wb.worksheets[0]

    total_citations = int(ov["B10"].value or 0)
    total_articles = int(ov["B14"].value or 0)
    cited_articles = int(ov["E14"].value or 0)
    citation_rate = round(cited_articles / total_articles * 100, 1) if total_articles else 0.0

    detail = wb.worksheets[1]
    headers = [detail.cell(1, c).value for c in range(1, detail.max_column + 1)]
    cols = {
        "rank": header_col(headers, "排名") or 1,
        "title": header_col(headers, "文章标题") or 2,
        "platform": header_col(headers, "发布平台") or 3,
        "domain": header_col(headers, "域名") or 4,
        "date": header_col(headers, "发布时间") or 5,
        "total": header_col(headers, "总引用") or 6,
        "deepseek": header_col(headers, "deepseek"),
        "doubao": header_col(headers, "豆包"),
        "yuanbao": header_col(headers, "元宝"),
        "wenxin": header_col(headers, "文心"),
        "tongyi": header_col(headers, "通义"),
        "kimi": header_col(headers, "kimi"),
        "cited": header_col(headers, "是否被引用") or 12,
        "link": header_col(headers, "文章链接") or 13,
    }

    seen = set()
    unique = []
    for r in range(2, detail.max_row + 1):
        title = detail.cell(r, cols["title"]).value
        if not title or "汇总" in str(title):
            continue
        link = str(detail.cell(r, cols["link"]).value or "")
        key = link or f"{title}|{detail.cell(r, cols['platform']).value}"
        if key in seen:
            continue
        seen.add(key)
        unique.append(r)

    ai_keys = ["deepseek", "doubao", "yuanbao", "wenxin", "tongyi", "kimi"]
    ai = {k: 0 for k in ai_keys}
    for r in unique:
        for k in ai_keys:
            ai[k] += cell_int(detail, r, cols[k])

    ai_sum = sum(ai.values())
    if ai_sum and total_citations and ai_sum != total_citations:
        factor = total_citations / ai_sum
        ai = {k: int(round(v * factor)) for k, v in ai.items()}
        drift = total_citations - sum(ai.values())
        if drift:
            top = max(ai, key=ai.get)
            ai[top] += drift

    top10 = []
    seen_rank = set()
    for r in range(2, detail.max_row + 1):
        rank = detail.cell(r, cols["rank"]).value
        title = detail.cell(r, cols["title"]).value
        if title is None or rank is None or str(rank).strip() == "":
            continue
        try:
            rank = int(rank)
        except (TypeError, ValueError):
            continue
        if rank < 1 or rank > 10 or rank in seen_rank:
            continue
        seen_rank.add(rank)
        date = detail.cell(r, cols["date"]).value
        if hasattr(date, "strftime"):
            date = date.strftime("%Y-%m-%d")
        else:
            date = str(date)[:10] if date else ""
        top10.append({
            "rank": rank,
            "title": str(title),
            "platform": short_platform(detail.cell(r, cols["platform"]).value),
            "domain": str(detail.cell(r, cols["domain"]).value or ""),
            "date": date,
            "total": cell_int(detail, r, cols["total"]),
            "deepseek": cell_int(detail, r, cols["deepseek"]),
            "doubao": cell_int(detail, r, cols["doubao"]),
            "yuanbao": cell_int(detail, r, cols["yuanbao"]),
            "wenxin": cell_int(detail, r, cols["wenxin"]),
            "tongyi": cell_int(detail, r, cols["tongyi"]),
            "kimi": cell_int(detail, r, cols["kimi"]),
            "isCited": str(detail.cell(r, cols["cited"]).value or "是"),
            "link": str(detail.cell(r, cols["link"]).value or ""),
        })
    top10.sort(key=lambda x: x["rank"])

    channels = []
    cited_channels = []
    if len(wb.worksheets) >= 3:
        ps = wb.worksheets[2]
        headers = [ps.cell(1, c).value for c in range(1, ps.max_column + 1)]
        cite_col = header_col(headers, "引用次数") or 5
        for r in range(2, ps.max_row + 1):
            name = ps.cell(r, 1).value
            if not name:
                continue
            short = short_platform(name)
            if not short or short in channels or short in {"未标注", "未知"}:
                continue
            channels.append(short)
            if cell_int(ps, r, cite_col) > 0:
                cited_channels.append(short)

    return {
        "total_articles": total_articles,
        "cited_articles": cited_articles,
        "citation_rate": citation_rate,
        "total_citations": total_citations,
        "ai_citations": ai,
        "top_channels": channels,
        "cited_channels": cited_channels,
        "top10": top10,
    }


def main():
    out_path = ROOT / "src" / "data" / "delivery_excel_1202.json"
    out = {}
    for key, name in FILES.items():
        path = BASE / name
        assert path.exists(), path
        print("parsing", key, path.name)
        out[key] = parse_file(path)
        d = out[key]
        print(
            f"  articles={d['total_articles']} cited={d['cited_articles']} "
            f"rate={d['citation_rate']}% cites={d['total_citations']} ai={d['ai_citations']}"
        )
        print(f"  channels={d['top_channels'][:6]}")
        if d["top10"]:
            print("  top1:", d["top10"][0]["title"][:40], d["top10"][0])

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print("wrote", out_path)


if __name__ == "__main__":
    main()
