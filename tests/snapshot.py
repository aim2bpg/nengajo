"""全デザイン（縦・横）と主な画面の指紋を取る。見た目を変えないつもりの直しの確認用。

使い方:
    python3 ../build.py --debug
    python3 snapshot.py ../dist/debug.html 直す前.json
    （直して、もう一度 build.py --debug）
    python3 snapshot.py ../dist/debug.html 直した後.json 直す前.json

必ず debug 版を使う（内部の関数を呼ぶため）。必要: pip install playwright pillow
ui_1024_back1 と ui_1366_back1 は、同じ版どうしでも違うことがある。
"""
import datetime as dt
import hashlib
import json
import pathlib
import sys
import tempfile

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

html = pathlib.Path(sys.argv[1]).resolve().as_uri()
out = sys.argv[2]
result = {}
errors = []
sha = lambda data: hashlib.sha1(data if isinstance(data, bytes) else data.encode()).hexdigest()

tmp = pathlib.Path(tempfile.mkdtemp())
photos = []
for n, color in enumerate(["#468", "#864", "#684", "#846"]):
    image = Image.new("RGB", (900, 700), color)
    ImageDraw.Draw(image).ellipse((100 + n * 90, 150, 420 + n * 90, 500), fill="#eec")
    image.save(tmp / f"{n}.jpg")
    photos.append(str(tmp / f"{n}.jpg"))

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--disable-gpu", "--font-render-hinting=none"])
    for width, height in [(1366, 650), (1024, 700), (390, 800)]:
        page = browser.new_page(viewport={"width": width, "height": height})
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.clock.set_fixed_time(dt.datetime(2026, 12, 27, 12))
        page.goto(html)
        page.wait_for_timeout(1500)

        def shot(name):
            page.wait_for_timeout(900)
            result[f"ui_{width}_{name}"] = sha(page.screenshot())

        shot("front0")
        page.click("#startone")
        shot("form")
        page.click("#onesubmit")
        shot("front1")
        page.click("button[data-p=pSender]")
        shot("sender")
        page.click("button[data-p=pAdjust]")
        shot("adjust")
        page.click("#nav button[data-t=back]")
        shot("back0")
        page.click("button[data-p=pText]")
        shot("text")
        page.click("button[data-p=pDesign]")
        page.set_input_files("#photos", photos)
        page.wait_for_timeout(2000)
        shot("back1")
        if width == 1366:
            for orient in "pl":
                page.click(f"#orient button[data-v={orient}]")
                for key in page.evaluate("GALLERY"):
                    for variant, title, sender in [("a", None, False), ("b", "あけましておめでとうございます", True)]:
                        page.evaluate(
                            "([k,t,s])=>{choose(k);setValue('title',t||ART[k].title);S.backSender=s}",
                            [key, title, sender],
                        )
                        result[f"art_{key}_{orient}_{variant}"] = sha(page.evaluate("fullImage().toDataURL()"))
        page.close()
    browser.close()

json.dump(result, open(out, "w"), indent=0)
print(f"{len(result)}件を記録しました。エラー: {errors[:5]}")
if len(sys.argv) > 3:
    before = json.load(open(sys.argv[3]))
    print("違い:", [k for k in sorted(set(before) | set(result)) if before.get(k) != result.get(k)])
