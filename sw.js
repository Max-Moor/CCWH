---
layout: null
permalink: /sw.js
---
{%- comment -%}
  Service worker de l'appli CCWH : garde une copie des pages pour
  qu'elles s'ouvrent même sans réseau. Rien à modifier ici.
  La version change à chaque publication du site, ce qui force la mise à jour.
{%- endcomment -%}
// Appli CCWH – fonctionnement hors ligne de base.
// Pages : réseau d'abord, copie en cache si pas de réseau.
// Images, styles : copie en cache d'abord, rafraîchie en arrière-plan.
{%- if site.onesignal.app_id != "" and site.onesignal.app_id %}
// Notifications push : on ajoute le code de OneSignal à NOTRE service worker
// (un seul service worker pour tout le site, sur /CCWH/).
// Si OneSignal ne répond pas, le mode hors ligne continue de marcher.
try { importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js"); } catch (e) {}
{%- endif %}
const VERSION = "ccwh-{{ site.time | date: '%Y%m%d%H%M%S' }}";
const BASE = {{ "/" | relative_url | jsonify }};
const PAGE_HORS_LIGNE = {{ "/hors-ligne/" | relative_url | jsonify }};
const A_PRECHARGER = [
  {{ "/" | relative_url | jsonify }},
  {{ site.appli.page_de_demarrage | relative_url | jsonify }},
  {{ "/pv/" | relative_url | jsonify }},
  {{ "/evenements/" | relative_url | jsonify }},
  {{ "/galerie/" | relative_url | jsonify }},
  {{ "/agenda.ics" | relative_url | jsonify }},
  {{ "/documents/" | relative_url | jsonify }},
  {{ "/installer/" | relative_url | jsonify }},
  PAGE_HORS_LIGNE,
  {{ "/assets/main.css" | relative_url | jsonify }},
  {{ "/assets/images/logo-ccwh.png" | relative_url | jsonify }},
  {{ "/assets/images/appli/icone-192.png" | relative_url | jsonify }}
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) =>
      // Une page manquante ne doit pas bloquer l'installation.
      Promise.all(A_PRECHARGER.map((url) => cache.add(url).catch(() => null)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(noms.filter((n) => n.startsWith("ccwh-") && n !== VERSION).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// On ne garde en cache que les vraies réponses du site.
// Une redirection (par ex. vers une future page de connexion) n'est jamais
// gardée : la connexion des membres pourra s'ajouter sans rien casser ici.
function aGarder(reponse) {
  return reponse && reponse.ok && reponse.type === "basic" && !reponse.redirected;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  // Espace comité (protégé par connexion) : jamais de copie sur le téléphone, toujours en direct.
  if (url.pathname.startsWith(BASE + "espace-comite") || url.pathname.startsWith(BASE + "intranet") || url.pathname.startsWith("/cdn-cgi/")) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((rep) => {
          if (aGarder(rep)) {
            const copie = rep.clone();
            caches.open(VERSION).then((c) => c.put(url.pathname, copie));
          }
          return rep;
        })
        .catch(() =>
          caches.match(url.pathname).then((r) => r || caches.match(PAGE_HORS_LIGNE))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((enCache) => {
      const reseau = fetch(req)
        .then((rep) => {
          if (aGarder(rep)) {
            const copie = rep.clone();
            caches.open(VERSION).then((c) => c.put(req, copie));
          }
          return rep;
        })
        .catch(() => enCache);
      return enCache || reseau;
    })
  );
});
