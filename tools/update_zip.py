#!/usr/bin/env python3
"""郵便番号データを最新にして、組み立て直す（追加のライブラリは不要）。

    python3 tools/update_zip.py

npm で公開されている jposta（日本郵便の公開データをまとめたもの）を取得し、
src/data/zipcode.gz を作り直す。取得したファイルは実行せず、データとして読むだけ。
途中で問題があれば、何も書き換えずに終わる。
"""
import base64
import gzip
import hashlib
import io
import json
import pathlib
import re
import subprocess
import sys
import tarfile
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data" / "zipcode.gz"
REGISTRY = "https://registry.npmjs.org/jposta/latest"
PREFS = "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県".split()


def fail(message):
    sys.exit(f"中止しました（データは変えていません）: {message}")


def get(url):
    with urllib.request.urlopen(url, timeout=60) as response:
        return response.read()


def download():
    info = json.loads(get(REGISTRY))
    if info.get("license") != "MIT":
        fail(f"ライセンスが変わっています: {info.get('license')}")
    package = get(info["dist"]["tarball"])
    kind, expected = info["dist"]["integrity"].split("-", 1)
    if base64.b64encode(hashlib.new(kind, package).digest()).decode() != expected:
        fail("ダウンロードしたファイルが壊れています")
    return info["version"], package


def read_table(package):
    """{7桁の郵便番号: (都道府県番号, 市区町村, 町域)}"""
    pattern = re.compile(r"var \w+ = (\[.*?\]), \w+ = (\[.*?\]), \w+ = \{\s*c:", re.S)
    table = {}
    chunks = set()
    with tarfile.open(fileobj=io.BytesIO(package), mode="r:gz") as tar:
        for member in tar.getmembers():
            name = re.fullmatch(r"package/dist/z(\d\d)-[^/]*\.js", member.name)
            if not name:
                continue
            found = pattern.search(tar.extractfile(member).read().decode("utf-8"))
            if not found:
                fail(f"データの形式が変わっています: {member.name}")
            try:
                cities, rows = (json.loads(part) for part in found.groups())
            except json.JSONDecodeError:
                fail(f"データの形式が変わっています: {member.name}")
            chunks.add(name[1])
            number, city = 0, None
            for delta, *rest in rows:
                number += int(delta)
                if rest and isinstance(rest[0], (int, float)):
                    city, rest = cities[int(rest[0])], rest[1:]
                area = rest[0] if rest and rest[0] else ""
                # 同じ番号が複数あるときは、最初のもの
                table.setdefault(f"{name[1]}{number:05d}", (city[1], city[0], area))
    if len(chunks) < 90 or len(table) < 100_000:
        fail(f"件数が少なすぎます: {len(table)}件")
    for number, pref, word in [("1000001", "東京都", "千代田"), ("5300001", "大阪府", "梅田")]:
        row = table.get(number)
        if not row or PREFS[row[0] - 1] != pref or word not in row[2]:
            fail(f"{number} の内容が想定と違います: {row}")
    return table


def encode(table):
    """画面側（src/js/address/zipcode.js）が読む形式。市区町村ごとに、番号は差分で持つ。"""
    lines, place, previous = [], None, 0
    for number in sorted(table):
        pref, city, area = table[number]
        if (pref, city) != place:
            place = (pref, city)
            lines.append(f"*{pref}\t{city}")
        lines.append(f"{int(number) - previous}\t{area}")
        previous = int(number)
    return "\n".join(lines).encode()


def main():
    try:
        version, package = download()
    except OSError as error:
        fail(f"取得できませんでした: {error}")
    table = read_table(package)
    text = encode(table)
    if DATA.exists() and gzip.decompress(DATA.read_bytes()) == text:
        print(f"すでに最新です（jposta {version}、{len(table)}件）")
        return
    DATA.write_bytes(gzip.compress(text, 9, mtime=0))
    print(f"郵便番号データを更新しました（jposta {version}、{len(table)}件）")
    subprocess.run([sys.executable, str(ROOT / "build.py"), *sys.argv[1:]], check=True)


if __name__ == "__main__":
    main()
