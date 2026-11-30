---
title: Procès-verbaux
permalink: /pv/
---

Retrouvez ici les procès-verbaux (PV) de toutes les réunions du comité,
du plus récent au plus ancien. Un PV est publié une fois **approuvé**
(en général au début de la réunion suivante).

{% assign liste_pv = site.pv | sort: "date" | reverse %}
{% if liste_pv.size > 0 %}
| Date | Réunion | Statut |
|------|---------|--------|
{% for pv in liste_pv -%}
| {{ pv.date | date: "%d/%m/%Y" }} | [{{ pv.title }}]({{ pv.url | relative_url }}) | {{ pv.statut | default: "—" }} |
{% endfor %}
{% else %}
*Aucun procès-verbal publié pour l'instant.*
{% endif %}

---

**Ajouter un PV ?** Toute la marche à suivre se trouve dans le fichier `README.md`
du dépôt GitHub, et le modèle à copier est dans `_modeles/modele-pv.md`.
