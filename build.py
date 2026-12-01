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
    data["version"] = data.get("version", DEFAULT_VERSION)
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

    data["git_hash"] = (sha[:7] if sha else get_git_hash())
    data["timestamp"] = datetime.now(timezone.utc).isoformat()
    data["features"] = [
        "100% Echte menselijke live stemmen tussen verkeerstoren en cockpit via LiveATC (0% computerstemmen, geen vooraf opgenomen bandjes).",
        "Strikte communicatie op vliegveldniveau met 5 vierkante sectorblokken: Noord, Oost, Zuid, West en Overvliegend.",
        "Live stemactiviteit-herkenning & ADS-B vliegtuigkoppeling: toont direct welk vliegtuig communiceert (vluchtnummer, callsign, registratie, toesteltype, route, hoogte, snelheid en vliegfase).",
        "Directe opnamefunctie in zowel ongecomprimeerd WAV (.wav) als MP3 (.mp3 via ingebouwde LAME encoder).",
        "Strakke Treinen-stijl interface met permanente linker zijbalk, vierkante blokken, donkere glassmorphism en live satellietkaart."
    ]

    with open(version_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")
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

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--ci", action="store_true")
    parser.add_argument("--sha", default="")
    parser.add_argument("--build", dest="build_num", default="")
    args = parser.parse_args()

    v = update_version(ci_mode=args.ci, sha=args.sha, build_num=args.build_num)
    print(f"✅ version.json bijgewerkt: v{v['version']} Build {v['build']} ({v['git_hash']})")
    verify_assets()
