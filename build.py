#!/usr/bin/env python3
"""
Torenradio Build & Release Compiler
====================================
Valideert alle applicatiebestanden en werkt version.json bij.
"""
import os
import sys
import json
import argparse
import subprocess
from datetime import datetime, timezone

APP_NAME = "Torenradio"
DEFAULT_VERSION = "1.0.0"

def get_git_hash() -> str:
    try:
        res = subprocess.run(
            ["git", "rev-parse", "--short", "HEAD"],
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            text=True,
            check=True,
        )
        return res.stdout.strip()
    except Exception:
        return "online"

def sync_app_files(version: str, build_num: int):
    base = os.path.dirname(__file__)

    app_js_path = os.path.join(base, "app.js")
    if os.path.exists(app_js_path):
        with open(app_js_path, "r", encoding="utf-8") as f:
            js_src = f.read()
        import re
        js_new = re.sub(
            r"const APP_VERSION\s*=\s*'[^']*';",
            f"const APP_VERSION = '{version}';",
            js_src,
            count=1,
        )
        if js_new != js_src:
            with open(app_js_path, "w", encoding="utf-8") as f:
                f.write(js_new)

    index_path = os.path.join(base, "index.html")
    if os.path.exists(index_path):
        with open(index_path, "r", encoding="utf-8") as f:
            html_src = f.read()
        import re
        html_new = re.sub(r"app\.js\?v=[0-9.]+", f"app.js?v={version}", html_src)
        html_new = re.sub(r"style\.css\?v=[0-9.]+", f"style.css?v={version}", html_new)
        html_new = re.sub(
            r'(<span id="helpVersionBadge" class="pill-tag cyan">)[^<]*(</span>)',
            rf"\g<1>v{version} Build {build_num}\2",
            html_new,
        )
        html_new = re.sub(
            r'(<span id="versionBadgeText">)[^<]*(</span>)',
            rf"\g<1>v{version}\2",
            html_new,
        )
        html_new = re.sub(
            r'(<span id="mobileVersionText">)[^<]*(</span>)',
            rf"\g<1>v{version}\2",
            html_new,
        )
        if html_new != html_src:
            with open(index_path, "w", encoding="utf-8") as f:
                f.write(html_new)


def update_version(ci_mode=False, sha="", build_num=""):
    version_path = os.path.join(os.path.dirname(__file__), "version.json")
    data = {}
    if os.path.exists(version_path):
        try:
            with open(version_path, "r", encoding="utf-8") as f:
                data = json.load(f)
        except Exception:
            pass

    data["app_name"] = APP_NAME
    cur_ver = str(data.get("version", DEFAULT_VERSION))
    cur = int(data.get("build", 1))
    if build_num:
        try:
            data["build"] = int(build_num)
        except ValueError:
            data["build"] = cur + 1
    elif ci_mode:
        data["build"] = cur + 1
    else:
        data["build"] = cur

    # Werk versienummer automatisch bij op basis van het buildnummer (1.0.<build>)
    parts = cur_ver.split(".")
    major_minor = ".".join(parts[:2]) if len(parts) >= 2 else "1.0"
    if ci_mode or build_num:
        data["version"] = f"{major_minor}.{data['build']}"
    else:
        data["version"] = cur_ver

    data["git_hash"] = (sha[:7] if sha else get_git_hash())
    data["timestamp"] = datetime.now(timezone.utc).isoformat()
    data["features"] = [
        "100% Echte menselijke live stemmen tussen verkeerstoren en cockpit via LiveATC (0% computerstemmen, geen vooraf opgenomen bandjes).",
        "Strikte communicatie op vliegveldniveau met 5 vierkante sectorblokken: Noord, Oost, Zuid, West en Overvliegend.",
        "Rode omlijning en automatisch verspringend communicatieblok op 1 vaste plek met alle live ADS-B vliegtuiggegevens (callsign, vluchtnummer, registratie, toesteltype, route, hoogte, snelheid, koers en vliegfase).",
        "Directe opnamefunctie in zowel ongecomprimeerd WAV (.wav) als MP3 (.mp3 via ingebouwde LAME encoder).",
        "Strakke Treinen-stijl interface met permanente linker zijbalk, vierkante blokken, donkere glassmorphism en live satellietkaart."
    ]

    with open(version_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")

    sync_app_files(data["version"], data["build"])
    return data

def verify_assets():
    required = ["index.html", "app.js", "style.css", "lame.min.js", "version.json", "manifest.json"]
    base = os.path.dirname(__file__)
    missing = False
    for req in required:
        p = os.path.join(base, req)
        if not os.path.exists(p) or os.path.getsize(p) == 0:
            print(f"❌ Bestand ontbreekt of is leeg: {req}")
            missing = True
        else:
            print(f"  ✓ {req:<15} ({os.path.getsize(p)/1024:.1f} KB)")
    if missing:
        sys.exit(1)

def verify_integrity():
    import re
    import shutil
    base = os.path.dirname(__file__)
    html_src = open(os.path.join(base, "index.html"), "r", encoding="utf-8").read()
    js_src = open(os.path.join(base, "app.js"), "r", encoding="utf-8").read()
    css_src = open(os.path.join(base, "style.css"), "r", encoding="utf-8").read()
    errors = []

    # 1. JavaScript syntax check indien node beschikbaar is
    if shutil.which("node"):
        res = subprocess.run(["node", "--check", os.path.join(base, "app.js")], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        if res.returncode != 0:
            errors.append(f"JS syntaxfout in app.js: {res.stderr.strip()}")

    # 2. Cross-browser audio & Safari/Brave regressiecontroles
    if "createMediaElementSource(" in js_src:
        errors.append("Verboden: createMediaElementSource() in app.js (dempt audio in Safari/WebKit)")
    if "captureStream(" in js_src or ".captureStream" in js_src:
        errors.append("Verboden: captureStream in app.js (faalt op cross-origin audio in Brave/Chrome en ontbreekt in Safari)")
    if re.search(r'<audio[^>]*id="liveAtcAudio"[^>]*crossorigin', html_src):
        errors.append("Verboden: crossorigin op #liveAtcAudio in index.html (kan iOS/Safari 302-streams blokkeren)")

    # 3. Controleer dat alle statische getElementById-calls in index.html bestaan
    html_ids = set(re.findall(r'id="([^"]+)"', html_src))
    dynamic_ids = {"talkingLiveBanner", "btnUnlockAutoTalk", "btnStopFollowNl", "adsb-jsonp-script", "adsb-nl-follow-script"}
    for ref_id in sorted(set(re.findall(r"document\.getElementById\('([^']+)'\)", js_src))):
        if ref_id not in html_ids and ref_id not in dynamic_ids:
            errors.append(f"Ontbrekend HTML-element voor getElementById('{ref_id}')")

    # 4. Controleer dat rode communicatie-highlights in style.css aanwezig zijn
    required_css = [
        ".comm-panel.voice-active",
        ".talking-flight-box.voice-active",
        ".log-panel.voice-active",
        ".log-entry.voice",
        ".flight-square-card.voice-talking",
        ".sector-block.voice-active",
    ]
    for sel in required_css:
        if sel not in css_src:
            errors.append(f"Ontbrekende CSS-selector voor rode spraakhighlight: {sel}")
    if ".main-content" in css_src:
        errors.append("Onbekende CSS-class .main-content in style.css (moet .app-main-viewport zijn)")

    if errors:
        for err in errors:
            print(f"❌ {err}")
        sys.exit(1)
    print("  ✓ Integriteit & cross-browser checks geslaagd")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--ci", action="store_true")
    parser.add_argument("--sha", default="")
    parser.add_argument("--build", dest="build_num", default="")
    args = parser.parse_args()

    v = update_version(ci_mode=args.ci, sha=args.sha, build_num=args.build_num)
    print(f"✅ version.json bijgewerkt: v{v['version']} Build {v['build']} ({v['git_hash']})")
    verify_assets()
    verify_integrity()
