"""Render Alpha Klima brand mockups (HTML -> PNG -> WebP) with headless Chrome.

Usage (from the repo root):  python3 scripts/mockups/build.py
Needs: pip install playwright pillow, and Chrome (set CHROME to its path).
Example content in these images must be labelled "Shembull / Example" where it is shown.
"""
import asyncio, os, pathlib, shutil
from playwright.async_api import async_playwright
from PIL import Image

HERE = pathlib.Path(__file__).parent
REPO = HERE.parents[1]
OUT = REPO / "public/mockups"
OUT.mkdir(parents=True, exist_ok=True)
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
shutil.copy(REPO / "src/app/fonts/archivo-latin-wdth-normal.woff2", HERE / "archivo.woff2")
LPHA, KLIMA = (HERE / "logo-paths.txt").read_text().splitlines()

INK, MUTED, LINE, S2, GOLD = "#0E0F11", "#5F636B", "#E4E4E0", "#F3F3F1", "#C9A063"

def logo(ink=INK, h=40):
    return f'''<svg viewBox="0 0 196 56" style="height:{h}px;width:auto;display:block">
<polygon points="0,40 15,2 24,2 9,40" fill="{GOLD}"/><polygon points="20,2 25.5,2 39,40 33.5,40" fill="{ink}"/>
<path fill="{ink}" d="{LPHA}"/><path fill="{ink}" d="{KLIMA}"/></svg>'''

BASE = f"""<style>
@font-face {{ font-family: Archivo; src: url(archivo.woff2) format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{ width: 100%; height: 100%; }}
body {{ font-family: Archivo, sans-serif; color: {INK}; -webkit-font-smoothing: antialiased; overflow: hidden; }}
.scene {{ position: relative; width: 100%; height: 100%; overflow: hidden;
  background: radial-gradient(120% 90% at 40% 20%, #F7F7F6 0%, #EEEEEC 60%, #E6E6E3 100%); }}
.shadow {{ box-shadow: 0 2px 4px rgba(10,12,16,.08), 0 30px 60px -22px rgba(10,12,16,.35), 0 70px 120px -50px rgba(10,12,16,.25); }}
.disp {{ font-weight: 800; font-stretch: 120%; letter-spacing: -0.035em; line-height: .95; }}
.muted {{ color: {MUTED}; }}
</style>"""

def warranty():
    field = lambda label: f'<div style="display:flex;gap:16px;align-items:flex-end;margin-top:26px"><span style="font-size:17px;color:{MUTED};white-space:nowrap">{label}</span><span style="flex:1;border-bottom:1.5px solid {LINE};height:1px"></span></div>'
    cert = f'''<div class="shadow" style="position:absolute;left:250px;top:110px;width:560px;height:790px;background:#fff;border-radius:6px;padding:56px 56px;transform:rotate(-4deg)">
  {logo(h=46)}
  <div style="margin-top:70px;font-size:18px;font-weight:600;color:{"#7E5F2C"}">Certifikatë garancie</div>
  <div class="disp" style="font-size:64px;margin-top:14px">Garanci<br>5 vjet</div>
  <div style="margin-top:22px;font-size:18px;line-height:1.45" class="muted">Për kondicionerin e shitur dhe të montuar nga Alpha Klima.</div>
  {field("Klienti")}{field("Modeli")}{field("Data e montimit")}{field("Tekniku")}
  <div style="position:absolute;left:56px;right:56px;bottom:46px;display:flex;justify-content:space-between;font-size:14px" class="muted">
    <span>Rruga Karl Gega, Tiranë</span><span>+355 68 895 6601</span></div>
</div>'''
    card_front = f'''<div class="shadow" style="position:absolute;left:830px;top:520px;width:560px;height:320px;background:{INK};border-radius:14px;padding:44px 48px;transform:rotate(6deg)">
  {logo(ink="#fff", h=54)}
  <div style="position:absolute;left:48px;bottom:40px;color:#fff">
    <div style="font-size:24px;font-weight:700;font-stretch:112%">+355 68 895 6601</div>
    <div style="font-size:15px;color:#A7ABB2;margin-top:6px">Shitje dhe montim kondicionerësh</div></div>
</div>'''
    card_back = f'''<div class="shadow" style="position:absolute;left:880px;top:190px;width:560px;height:320px;background:#fff;border-radius:14px;padding:44px 48px;transform:rotate(-2deg)">
  <div style="font-size:15px" class="muted">Mitsubishi Electric · Hisense · Bruno</div>
  <div class="disp" style="font-size:44px;margin-top:18px">Montim brenda<br>24 orësh</div>
  <div style="position:absolute;left:48px;bottom:40px;font-size:15px" class="muted">Bulevardi i Ri, Rruga Karl Gega, Tiranë</div>
  <div style="position:absolute;right:48px;bottom:44px;width:70px;height:4px;border-radius:2px;background:{GOLD}"></div>
</div>'''
    return f'<div class="scene">{cert}{card_back}{card_front}</div>'

def phone_quote():
    me = lambda t: f'<div style="align-self:flex-end;max-width:78%;background:{INK};color:#fff;padding:14px 18px;border-radius:20px 20px 6px 20px;font-size:17px;line-height:1.35">{t}</div>'
    them = lambda t: f'<div style="align-self:flex-start;max-width:80%;background:{S2};padding:14px 18px;border-radius:20px 20px 20px 6px;font-size:17px;line-height:1.35">{t}</div>'
    screen = f'''<div style="height:56px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 30px 6px;font-size:16px;font-weight:650"><span>9:41</span><span>●●●</span></div>
<div style="display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid {LINE}">
  <div style="width:46px;height:46px;border-radius:50%;background:{INK};display:flex;align-items:center;justify-content:center">
    <svg viewBox="0 0 40 40" style="width:24px"><polygon points="0,40 15,2 24,2 9,40" fill="{GOLD}"/><polygon points="20,2 25.5,2 39,40 33.5,40" fill="#fff"/></svg></div>
  <div><div style="font-weight:700;font-size:18px">Alpha Klima</div><div class="muted" style="font-size:14px">Rruga Karl Gega, Tiranë</div></div></div>
<div style="display:flex;flex-direction:column;gap:12px;padding:22px 18px">
  {me("Përshëndetje! Dua një kondicioner për një dhomë 20&nbsp;m².")}
  {them("Përshëndetje! Mund t'ju sugjerojmë Mitsubishi Electric ose Hisense. Ejani ta shihni në showroom ose ju dërgojmë ofertën këtu.")}
  {me("Mitsubishi. Kur mund ta montoni?")}
  {them("Brenda 24 orësh. Kondicioneri ka garanci 5 vjet.")}
  {me("Shkëlqyeshëm, faleminderit!")}
</div>'''
    return f'''<div class="scene">
<div class="shadow" style="position:absolute;left:50%;top:120px;margin-left:-215px;width:430px;height:880px;border-radius:64px;background:#141416;padding:15px">
  <div style="position:relative;width:100%;height:100%;border-radius:50px;overflow:hidden;background:#fff">
   <div style="position:absolute;top:13px;left:50%;width:116px;height:34px;margin-left:-58px;border-radius:20px;background:#141416"></div>{screen}</div></div>
<div class="shadow" style="position:absolute;left:110px;top:760px;width:330px;padding:26px 28px;background:#fff;border-radius:18px">
  <div class="muted" style="font-size:15px">Montim</div><div class="disp" style="font-size:40px;margin-top:6px">24 orë</div></div>
<div class="shadow" style="position:absolute;right:110px;top:260px;width:300px;padding:26px 28px;background:#fff;border-radius:18px">
  <div class="muted" style="font-size:15px">Garanci</div><div class="disp" style="font-size:40px;margin-top:6px">5 vjet</div></div>
</div>'''

SCENES = {
    "mock-warranty": (1600, 1000, warranty),
    "mock-phone-quote": (1200, 1100, phone_quote),
}

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        for name, (w, h, fn) in SCENES.items():
            html = HERE / f"_{name}.html"
            html.write_text(f"<!doctype html><meta charset=utf-8>{BASE}{fn()}")
            page = await browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
            await page.goto(html.as_uri()); await page.wait_for_timeout(400)
            png = HERE / f"_{name}.png"
            await page.screenshot(path=str(png))
            Image.open(png).convert("RGB").save(OUT / f"{name}.webp", "WEBP", quality=84, method=6)
            png.unlink(); html.unlink()
            print("wrote", name)
        await browser.close()

asyncio.run(main())
