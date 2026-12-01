"""Rappels automatiques : envoie une notification OneSignal la veille de chaque
événement de _data/agenda.yml. Lancé chaque jour par .github/workflows/rappels.yml.

Rien à modifier ici : l'App ID est lu dans _config.yml, la clé secrète vient
du secret GitHub ONESIGNAL_REST_API_KEY.
"""
import datetime
import json
import os
import sys
import urllib.error
import urllib.request
from zoneinfo import ZoneInfo

import yaml

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://max-moor.github.io/CCWH"
SEGMENTS = ["Total Subscriptions", "Subscribed Users"]  # nom selon l'âge du compte OneSignal


def lire(chemin):
    with open(os.path.join(RACINE, chemin), encoding="utf-8") as f:
        return yaml.safe_load(f)


def envoyer(app_id, cle, titre, texte, url):
    for segment in SEGMENTS:
        corps = {
            "app_id": app_id,
            "target_channel": "push",
            "included_segments": [segment],
            "headings": {"en": titre, "fr": titre},
            "contents": {"en": texte, "fr": texte},
            "url": url,
        }
        req = urllib.request.Request(
            "https://api.onesignal.com/notifications?c=push",
            data=json.dumps(corps).encode(),
            headers={"Content-Type": "application/json", "Authorization": "Key " + cle},
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                rep = json.loads(r.read() or b"{}")
        except urllib.error.HTTPError as e:
            rep = {"errors": [e.read().decode(errors="replace")]}
        if not rep.get("errors"):
            print(f"Envoyé ({segment}) : {titre} / {texte} -> {rep.get('id')}")
            return True
        print(f"Segment « {segment} » : {rep['errors']}")
    return False


def main():
    test = os.environ.get("TEST") == "true"
    cle = os.environ.get("ONESIGNAL_REST_API_KEY", "").strip()
    app_id = (lire("_config.yml").get("onesignal") or {}).get("app_id", "")
    if not cle or not app_id:
        print("Pas de clé ONESIGNAL_REST_API_KEY ou pas d'App ID : rien à envoyer.")
        return 0

    if test:
        ok = envoyer(app_id, cle, "Test CCWH", "Les rappels automatiques fonctionnent ✅", SITE + "/evenements/")
        return 0 if ok else 1

    demain = datetime.datetime.now(ZoneInfo("Europe/Brussels")).date() + datetime.timedelta(days=1)
    evts = [e for e in (lire("_data/agenda.yml") or []) if str(e.get("date")) == demain.isoformat()]
    if not evts:
        print(f"Aucun événement le {demain:%d/%m/%Y}.")
        return 0

    ok = True
    for e in sorted(evts, key=lambda e: str(e.get("heure") or "")):
        heure = str(e.get("heure") or "").replace(":", "h")
        texte = (f"Demain {heure}" if heure else "Demain") + (f" · {e['lieu']}" if e.get("lieu") else "")
        ok = envoyer(app_id, cle, f"Rappel : {e.get('titre', 'événement')}", texte, SITE + "/evenements/") and ok
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
