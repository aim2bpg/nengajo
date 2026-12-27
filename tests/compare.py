"""2つの版の HTML に同じ操作をして、結果が同じかを調べる。

使い方: python3 compare.py <前の版.html> <新しい版.html>
必要: pip install playwright && playwright install chromium
"""
import datetime as dt
import hashlib
import io
import pathlib
import sys
import tempfile

from playwright.sync_api import sync_playwright

tmp = pathlib.Path(tempfile.mkdtemp())
CSV = "姓,名,郵便番号,住所1,住所2,連名1,喪中\n山田,太郎,1000001,東京都千代田区千代田1-1,見本101,花子,\n佐藤,次郎,530-0001,大阪府大阪市北区梅田1-2-3,,,喪中\n鈴木,,060000,,,,\n"
(tmp / "sjis.csv").write_bytes(CSV.encode("cp932"))
(tmp / "u16.tsv").write_bytes(CSV.replace(",", "\t").encode("utf-16"))
(tmp / "one.csv").write_text("氏名,住所,電話\n高橋 一,北海道札幌市中央区1,000\n", encoding="utf-8")

# 写真は手元で作る
from PIL import Image, ImageDraw

photos = []
for n, color in enumerate(["#468", "#864", "#684"]):
    im = Image.new("RGB", (900, 700), color)
    ImageDraw.Draw(im).ellipse((100 + n * 90, 150, 420 + n * 90, 500), fill="#eec")
    im.save(tmp / f"{n}.jpg")
    photos.append(str(tmp / f"{n}.jpg"))

sha = lambda s: hashlib.sha1(s if isinstance(s, bytes) else s.encode()).hexdigest()[:12]
STATE = """() => ({
 text: document.querySelector('header').innerText + document.querySelector('main').innerText,
 print: [...document.querySelectorAll('#print .card')].map(c => c.outerHTML).join(''),
 ask: document.querySelector('#ask').open ? document.querySelector('#ask').innerText : '',
 fields: [...document.querySelectorAll('input:not([type=file]),textarea,select')].map(i => i.type === 'checkbox' ? i.checked : i.value).join('|'),
 store: localStorage.getItem('nenga-settings'),
 sheet: document.querySelector('#sheet').innerHTML,
 front: document.querySelector('#fprev').innerHTML,
 canvas: document.querySelector('#bprev').toDataURL(),
 prints: window.__prints,
})"""


def run(browser, html):
    log = []
    ctx = browser.new_context(viewport={"width": 1366, "height": 768}, accept_downloads=True)
    pg = ctx.new_page()
    pg.clock.set_fixed_time(dt.datetime(2026, 12, 27, 12))
    pg.add_init_script("window.__prints=0;window.print=()=>{window.__prints++;dispatchEvent(new Event('beforeprint'))}")
    pg.on("pageerror", lambda e: log.append(("error", str(e))))
    pg.on("dialog", lambda d: (log.append(("alert", d.message)), d.accept()))
    pg.goto(pathlib.Path(html).resolve().as_uri())
    pg.wait_for_timeout(1500)

    def mark(name, wait=700):
        pg.wait_for_timeout(wait)
        s = pg.evaluate(STATE)
        log.extend((f"{name}.{k}", v if k in ("ask", "prints") else sha(str(v))) for k, v in s.items())

    def answer(yes, name):
        mark(name, 300)
        if pg.evaluate("document.querySelector('#ask').open"):
            pg.locator("#ask div button").nth(1 if yes else 0).click()
            mark(name + "_after")

    def save(selector, name):
        with pg.expect_download() as d:
            pg.click(selector)
        log.append((name, d.value.suggested_filename, sha(pathlib.Path(d.value.path()).read_bytes())))

    mark("start")
    save("#tmpl", "template")
    pg.click("#startone")
    mark("form")
    pg.click("#onesubmit")
    mark("added")
    pg.click("#onebtn")
    pg.fill("#oneform [name=sei]", "田中")
    pg.fill("#oneform [name=zip]", "1500001")
    mark("zip_lookup", 2000)
    pg.click("#onesubmit")
    mark("added2")
    pg.click("#print1")
    answer(True, "print_one")
    pg.click("#printAll")
    answer(False, "print_all_cancel")
    pg.click("#printAll")
    answer(True, "print_all")
    save("#export", "export")
    mark("exported")
    pg.locator(".ops button", has_text="編集").first.click()
    pg.click("#more summary")
    pg.fill("#oneform [name=co]", "見本商事")
    pg.click("#onesubmit")
    mark("edited")
    pg.locator(".ops button", has_text="削除").first.click()
    answer(True, "delete")
    pg.set_input_files("#csv", str(tmp / "sjis.csv"))
    answer(False, "load_dirty_cancel")
    pg.set_input_files("#csv", str(tmp / "sjis.csv"))
    answer(True, "load_sjis")
    pg.click("#none")
    mark("none")
    pg.click("#all")
    mark("all")
    pg.locator("#tbl input").nth(1).click()
    mark("uncheck")
    save("#export", "export2")
    pg.set_input_files("#csv", str(tmp / "u16.tsv"))
    mark("load_utf16")
    pg.set_input_files("#csv", str(tmp / "one.csv"))
    mark("load_fullname")
    pg.click("#onebtn")
    pg.fill("#oneform [name=sei]", "伊藤")
    pg.click("#onesubmit")
    mark("fullname_add")
    save("#export", "export3")
    data = pg.evaluate_handle(
        "t=>{const d=new DataTransfer();d.items.add(new File([t],'drop.csv'));return d}", CSV
    )
    pg.dispatch_event("#front", "drop", {"dataTransfer": data})
    mark("drop", 1200)
    for tab in ["pSender", "pAdjust"]:
        pg.click(f"button[data-p={tab}]")
        mark(tab)
    pg.click("button[data-p=pSender]")
    pg.fill("[data-s=zip]", "5300001")
    pg.fill("[data-s=name]", "見本 花子")
    mark("sender", 2000)
    pg.click("#clear")
    mark("clear")

    pg.click("#nav button[data-t=back]")
    mark("back")
    pg.click("#bprint")
    answer(True, "back_print_sender")
    answer(False, "back_print_nophoto")
    pg.set_input_files("#photos", photos)
    mark("photos", 2000)
    box = pg.locator("#bprev").bounding_box()
    pg.locator("#zoom").fill("1.8")
    pg.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 3)
    pg.mouse.down()
    pg.mouse.move(box["x"] + box["width"] / 2 + 50, box["y"] + box["height"] / 3 + 30, steps=4)
    pg.mouse.up()
    mark("zoom_drag")
    pg.locator("#thumbs img").nth(2).click()
    mark("swap")
    pg.click("#orient button[data-v=l]")
    pg.click(".step button[data-d='1']")
    pg.click("#bprint")
    answer(True, "back_print_sender2")
    mark("back_printed", 1500)
    save("#bsave", "jpg")
    pg.click("#filters button[data-f=m]")
    mark("filter")
    pg.click("#pager button[data-d='1']") if pg.is_visible("#pager") else None
    mark("page2")
    pg.click("button[data-p=pText]")
    pg.locator("#msgs button").nth(2).click()
    pg.locator("#titles button").nth(4).click()
    pg.check("[data-s=backSender]")
    mark("text")
    pg.select_option("#year", "2030")
    mark("year", 1500)
    pg.reload()
    mark("reload", 2000)
    ctx.close()
    return log


with sync_playwright() as p:
    browser = p.chromium.launch(args=["--disable-gpu", "--font-render-hinting=none"])
    old, new = run(browser, sys.argv[1]), run(browser, sys.argv[2])
    browser.close()
diff = [(a, b) for a, b in zip(old, new) if a != b]
print(f"{len(old)} / {len(new)} 件を比較、違い {len(diff)} 件")
for a, b in diff[:25]:
    print("  前", str(a)[:200], "\n  新", str(b)[:200])
print("エラー:", [x for x in old + new if x[0] == "error"][:5])
