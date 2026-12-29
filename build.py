#!/usr/bin/env python3
"""src/ の部品を、配布用の HTML 1ファイルにまとめる（追加のライブラリは不要）。

    python3 build.py           dist/年賀状印刷ツール.html
    python3 build.py --url https://ユーザー名.github.io/リポジトリ名/
                               公開用の dist/site/ も作る（index.html・ogp.png・sitemap.xml）
    --repo https://github.com/ユーザー名/リポジトリ名
                               画面右上の GitHub アイコンの行き先。
                               github.io の --url を指定したときは自動で決まる
    python3 build.py --debug   dist/debug.html（テスト用。内部の名前を外から触れる）
"""
import base64
import json
import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"

# 読み込む順番。前のファイルで定義したものを、後ろのファイルが使う。
SCRIPTS = """
core/dom core/settings
address/csv address/zipcode
back/canvas back/draw back/materials back/zodiac back/lettering
back/designs/index back/designs/*
back/designs/apply-look
back/photos back/gallery
address/card address/sheet address/sender address/list
app/print app/year app/main
""".split()

# (CSS のフォント名, ファイル名, 太さ)
FONTS = [
    ("NengaBrush", "yuji-syuku-japanese-400-normal", None),
    ("NengaMincho", "shippori-mincho-japanese-500-normal", None),
    ("NengaEn", "cormorant-garamond-latin-600-normal", None),
    ("NengaHand", "caveat-latin-700-normal", 700),
    ("NengaJost", "jost-latin-500-normal", 500),
    ("NengaJost", "jost-latin-600-normal", 600),
    ("NengaMaru", "zen-maru-gothic-japanese-500-normal", 500),
    ("NengaPen", "yusei-magic-japanese-400-normal", 400),
]


# 検索結果や、リンクを貼ったときに出る文言
TITLE = "年賀状印刷ツール｜宛名と写真面を無料で印刷（インストール不要）"
DESCRIPTION = (
    "年賀状の宛名面と写真入りの裏面を、はがきに印刷できる無料ツール。CSVの住所録に対応し、郵便番号から住所も入ります。"
    "インストールも登録も不要で、住所録と写真は外部に送られません。"
)


def site_meta(url):
    """公開先のアドレスが分かるときだけ入れられる情報。"""
    if not url:
        return ""
    app = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "年賀状印刷ツール",
        "url": url,
        "description": DESCRIPTION,
        "inLanguage": "ja",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Any",
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "JPY"},
    }
    return "\n    ".join(
        [
            f'<link rel="canonical" href="{url}" />',
            f'<meta property="og:url" content="{url}" />',
            f'<meta property="og:image" content="{url}ogp.png" />',
            '<meta name="twitter:card" content="summary_large_image" />',
            f'<script type="application/ld+json">{json.dumps(app, ensure_ascii=False)}</script>',
        ]
    )


# GitHub のマーク（Primer Octicons, MIT License）
GITHUB_MARK = "M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656"


def repo_from(url):
    """https://名前.github.io/リポジトリ名/ から、リポジトリのアドレスを作る。"""
    found = re.fullmatch(r"https://([\w-]+)\.github\.io/(?:([\w.-]+)/)?", url or "")
    if not found:
        return None
    user, name = found.groups()
    return f"https://github.com/{user}/{name or user + '.github.io'}"


def repo_link(repo):
    """画面右上のアイコン。アドレスが分からないときは何も出さない。"""
    if not repo:
        return ""
    return (
        f'<a id="repo" href="{repo}" target="_blank" rel="noopener noreferrer" '
        'title="ソースコード（GitHub）" aria-label="ソースコード（GitHub）">'
        f'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="{GITHUB_MARK}"/></svg></a>'
    )


def read(path):
    return path.read_text(encoding="utf-8")


def scripts():
    listed = [SRC / "js" / f"{name}.js" for name in SCRIPTS if not name.endswith("*")]
    for name in SCRIPTS:
        if name.endswith("*"):
            folder = SRC / "js" / name[:-2]
            extra = sorted(p for p in folder.glob("*.js") if p not in listed)
            at = listed.index(folder / "index.js") + 1
            listed[at:at] = extra
        else:
            assert (SRC / "js" / f"{name}.js").is_file(), name
    return "\n".join(read(p) for p in listed)


def font_css():
    rules = []
    for family, name, weight in FONTS:
        data = base64.b64encode((SRC / "fonts" / f"{name}.woff2").read_bytes()).decode()
        extra = f"font-weight:{weight};" if weight else ""
        rules.append(f'@font-face{{font-family:"{family}";{extra}src:url(data:font/woff2;base64,{data}) format("woff2")}}\n')
    return "".join(rules)


def build(debug=False, url=None, repo=None):
    js = scripts()
    if not debug:
        # 全体を関数で包み、内部の名前がブラウザの機能（print など）を上書きしないようにする
        js = '(()=>{\n"use strict";\n' + js + "\n})();\n"
    licenses = "".join(read(p) + "\n" for p in [ROOT / "LICENSE", *sorted((SRC / "fonts").glob("LICENSE-*.txt"))])
    css = "".join(read(p) for p in sorted((SRC / "styles").glob("*.css")))
    page = read(SRC / "index.html")
    for key, value in {
        "__TITLE__": TITLE,
        "__DESCRIPTION__": DESCRIPTION,
        "__SITE_META__": site_meta(url),
        "__REPO_LINK__": repo_link(repo or repo_from(url)),
        "__LICENSE__": licenses.replace("--", "- -"),
        "__CSS__": css,
        "__FONTCSS__": font_css(),
        "__JS__": js,
        "__ZIP__": base64.b64encode((SRC / "data" / "zipcode.gz").read_bytes()).decode(),
    }.items():
        assert page.count(key) == (2 if key in ("__TITLE__", "__DESCRIPTION__") else 1), key
        page = page.replace(key, value)
    out = ROOT / "dist" / ("debug.html" if debug else "年賀状印刷ツール.html")
    out.parent.mkdir(exist_ok=True)
    out.write_text(page, encoding="utf-8")
    print(f"{out.relative_to(ROOT)}  {out.stat().st_size / 1e6:.1f} MB")
    if url:
        site = out.parent / "site"
        site.mkdir(exist_ok=True)
        (site / "index.html").write_text(page, encoding="utf-8")
        shutil.copy(SRC / "site" / "ogp.png", site / "ogp.png")
        # Search Console の所有権確認ファイル
        for proof in (SRC / "site").glob("google*.html"):
            shutil.copy(proof, site / proof.name)
        (site / "sitemap.xml").write_text(
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            f"  <url><loc>{url}</loc></url>\n"
            "</urlset>\n",
            encoding="utf-8",
        )
        print("dist/site/  公開用")


if __name__ == "__main__":
    address = None
    if "--url" in sys.argv:
        address = sys.argv[sys.argv.index("--url") + 1].rstrip("/") + "/"
        assert address.startswith("https://") and not set('"<> ') & set(address), address
    repository = None
    if "--repo" in sys.argv:
        repository = sys.argv[sys.argv.index("--repo") + 1]
        assert repository.startswith("https://") and not set('"<> ') & set(repository), repository
    build("--debug" in sys.argv, address, repository)
