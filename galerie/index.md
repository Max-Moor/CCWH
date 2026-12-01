---
title: Galerie photos
permalink: /galerie/
---
{%- comment -%}
  Cette page se remplit toute seule avec les photos indiquées dans _data/agenda.yml
  (champs « photos » et « album » de chaque événement). Rien à modifier ici.
{%- endcomment -%}
{%- assign tous = site.data.agenda | sort: "date" | reverse -%}
{%- assign n = 0 -%}

Les souvenirs des sorties du comité, événement par événement.

{% for e in tous -%}
{%- if e.photos.size > 0 or e.album -%}
{%- assign n = n | plus: 1 -%}
<section class="ccwh-galerie-evenement">
  <h2>{{ e.titre }} <span class="ccwh-discret">· {{ e.date | date: "%d/%m/%Y" }}</span></h2>
  {%- if e.photos.size > 0 %}
  <div class="ccwh-galerie-grille">
    {%- for p in e.photos %}
    <figure><a href="{{ p.fichier | relative_url }}" target="_blank"><img src="{{ p.fichier | relative_url }}" alt="{{ p.legende | default: e.titre | escape }}" loading="lazy"></a>{% if p.legende %}<figcaption>{{ p.legende }}</figcaption>{% endif %}</figure>
    {%- endfor %}
  </div>
  {%- endif %}
  {%- if e.album %}<p><a class="ccwh-btn ccwh-btn-bordeaux" href="{{ e.album }}" target="_blank" rel="noopener">Voir tout l’album</a></p>{% endif %}
</section>
{%- endif -%}
{%- endfor %}

{% if n == 0 %}
<p class="a-completer">Aucune photo pour l’instant. Les photos s’ajoutent dans <code>_data/agenda.yml</code>
(voir le README, rubrique « Galerie photos »). Uniquement des photos de groupe ou de cortège,
avec l’accord des personnes reconnaissables.</p>
{% endif %}
