---
title: Procès-verbaux
permalink: /pv/
---

Retrouvez ici les procès-verbaux (PV) de toutes les réunions du comité,
du plus récent au plus ancien. Un PV est publié une fois **approuvé**
(en général au début de la réunion suivante).

{% assign pv_prives = site.data.documents_prives | where: "type", "pv" %}
{% if site.espace_protege and pv_prives.size > 0 %}
### 🔒 PV complets (réservés aux membres)

Ces PV contiennent des informations internes. Ils s'ouvrent après connexion à l'Espace comité.

| Date | Réunion | |
|------|---------|---|
{% for d in pv_prives -%}
| {{ d.date | date: "%d/%m/%Y" }} | [{{ d.titre }}]({{ '/espace-comite/documents/' | append: d.html | relative_url }}) | [PDF]({{ '/espace-comite/documents/' | append: d.pdf | relative_url }}) |
{% endfor %}

### PV publics
{% endif %}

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
