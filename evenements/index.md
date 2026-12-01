---
title: Agenda
permalink: /evenements/
---
{%- comment -%}
  Cette page se remplit toute seule à partir du fichier _data/agenda.yml.
  Pour ajouter, corriger ou retirer un événement : modifier _data/agenda.yml, pas cette page.
{%- endcomment -%}
{%- assign aujourdhui = site.time | date: "%Y-%m-%d" -%}
{%- assign tous = site.data.agenda | sort: "date" -%}

<p>Les sorties et événements de la saison où le comité et le team princier sont attendus.
Les événements passés sont rangés plus bas, en archive.</p>

<p><a class="ccwh-btn ccwh-btn-bordeaux" href="{{ '/agenda.ics' | relative_url }}" download>{% include icone.html nom="telecharger" %} Ajouter à mon agenda (.ics)</a>
<br><span class="ccwh-discret">Le fichier s'ouvre dans Google Agenda, Outlook ou le calendrier du téléphone.</span></p>

{% include prochain-evenement.html %}

<p><a href="{{ '/galerie/' | relative_url }}">{% include icone.html nom="photo" %} Galerie photos des sorties</a></p>

<h2 id="a-venir">À venir</h2>
<ul class="ccwh-agenda" id="liste-a-venir">
{%- for e in tous -%}
  {%- assign d = e.date | date: "%Y-%m-%d" -%}
  {%- if d >= aujourdhui %}{% include agenda-ligne.html e=e %}{% endif -%}
{%- endfor -%}
</ul>
<p class="ccwh-discret" id="rien-a-venir" hidden>Aucun événement à venir pour l'instant.</p>

<h2 id="passes">Événements passés</h2>
<ul class="ccwh-agenda ccwh-agenda-passes" id="liste-passes">
{%- assign tous_inverse = tous | reverse -%}
{%- for e in tous_inverse -%}
  {%- assign d = e.date | date: "%Y-%m-%d" -%}
  {%- if d < aujourdhui %}{% include agenda-ligne.html e=e %}{% endif -%}
{%- endfor -%}
</ul>

<script>
// Le site n'est reconstruit qu'à chaque modification : ce petit script range
// chaque jour les événements devenus passés, sans rien avoir à faire.
(function () {
  var t = new Date(), auj = t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
  var venir = document.getElementById('liste-a-venir'), passes = document.getElementById('liste-passes');
  Array.prototype.slice.call(venir.children).forEach(function (li) {
    if (li.dataset.date < auj) passes.insertBefore(li, passes.firstChild);
  });
  document.getElementById('rien-a-venir').hidden = venir.children.length > 0;
})();
</script>
