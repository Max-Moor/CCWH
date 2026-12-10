---
layout: espace
title: Espace comité
permalink: /espace-comite/
noindex: true
---
{%- comment -%}
  Le contenu du tableau de bord (prochaine réunion, tâches, agenda interne, rôles)
  se modifie dans le fichier _data/espace_comite.yml.
  Pour l'instant cette page est en accès libre : rien de confidentiel ici.
{%- endcomment -%}
{% include prochain-evenement.html %}
<aside class="ccwh-encart-appli">
  {% include icone.html nom="cadenas" taille=28 %}
  <div>
    <strong>Espace membres (documents confidentiels)</strong>
    <span>PV complets et documents internes. Connexion par e-mail, réservée aux membres autorisés.</span>
  </div>
  <a class="ccwh-btn ccwh-btn-bordeaux" href="{{ site.espace_membres_url }}" rel="noopener">Se connecter</a>
</aside>
<aside class="ccwh-encart-appli">
  {% include icone.html nom="telephone" taille=28 %}
  <div>
    <strong>Mettez l’espace comité sur votre téléphone</strong>
    <span>Gratuit, sans store, et lisible même sans réseau.</span>
  </div>
  <a class="ccwh-btn ccwh-btn-bordeaux" href="{{ '/installer/' | relative_url }}">Installer l’appli</a>
</aside>
{% include notifications.html %}
