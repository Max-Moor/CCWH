# Site du Comité du Carnaval Welkenraedt-Herbesthal (CCWH)

Ce dépôt contient le site public du comité : procès-verbaux de réunion, cortèges,
événements, documents officiels et présentation du comité.

Le site est construit automatiquement par **GitHub Pages** à partir de simples fichiers
texte au format **Markdown** (`.md`). Aucune connaissance en programmation n'est nécessaire :
on modifie un fichier directement sur github.com, on enregistre, et le site se met à jour
tout seul en 1 à 2 minutes.

---

## 1. Organisation des fichiers

| Fichier / dossier | Ce qu'il contient | Adresse sur le site |
|---|---|---|
| `_data/accueil.yml` | **Contenu de la page d'accueil** : prochain cortège, agenda, photos, actualités, contacts | `/` |
| `_data/espace_comite.yml` | **Contenu de l'espace comité** : prochaine réunion, tâches, agenda interne, rôles | `/espace-comite/` |
| `index.md` | Page d'accueil (ne contient que la mise en page, rien à modifier) | `/` |
| `espace-comite/index.md` | Tableau de bord de l'espace comité | `/espace-comite/` |
| `pv/index.md` | Liste des PV (se remplit toute seule) | `/pv/` |
| `_pv/` | **Un fichier par procès-verbal** | `/pv/nom-du-fichier/` |
| `_modeles/modele-pv.md` | Modèle de PV à copier (non publié) | — |
| `_modeles/0-…` à `5-…` | Documents de travail internes de la refonte (guide de réunion, statut juridique, convocation d'AG, recrutement, plan de publication) – non publiés | — |
| `documents/contrats/` | Modèles vierges de contrats (fourniture, prestation, participation au cortège) | `/documents/contrats/…/` |
| `corteges/index.md` | Informations sur les cortèges | `/corteges/` |
| `_data/agenda.yml` | **Agenda des sorties et événements** (une ligne par événement). Alimente la page Agenda, l'accueil et le fichier `.ics` | `/evenements/`, `/agenda.ics` |
| `evenements/index.md` | Page Agenda (se remplit toute seule, rien à modifier) | `/evenements/` |
| `documents/` | Protocole, cahier des charges, contrats | `/documents/` |
| `comite/` | Membres, rôles, recrutement | `/comite/` |
| `_config.yml` | Réglages du site (titre, menu…) | — |
| `_layouts/`, `assets/` | Mise en page et style (à ne pas toucher sauf besoin) | — |

Les emplacements à remplir sont signalés par **`[À compléter]`**, `JJ/MM/AAAA`, ou par
un encadré jaune « À compléter » sur le site. Une fois une section remplie, supprimer l'encadré.

---

## 2. Mettre à jour l'accueil et l'espace comité

Tout le contenu de ces deux pages est rangé dans deux fichiers faciles à lire :

- `_data/agenda.yml` : les événements de l'agenda. Les passés sont rangés à part automatiquement,
  et le fichier `/agenda.ics` (à importer dans Google Agenda ou un téléphone) se met à jour tout seul.
  Ce fichier est public : jamais d'e-mail, de téléphone ni d'IBAN ;
- `_data/accueil.yml` : nom et date du prochain cortège (la date active le compte à rebours),
  photos, actualités, adresses de contact ;
- `_data/espace_comite.yml` : prochaine réunion, tâches, agenda interne, qui fait quoi.

Ouvrir le fichier sur github.com, cliquer sur le crayon ✏️, changer le texte **entre guillemets**,
puis **Commit changes**. Les lignes commençant par `#` sont des explications.
Garder les espaces au début des lignes tels quels : ils comptent.
Une ligne `exemple: true` affiche un badge jaune « Exemple » : la supprimer quand l'élément est réel.

> ⚠️ **L'espace comité est en accès libre pour l'instant.** Tout ce qui s'y trouve est visible
> par n'importe qui sur internet. N'y mettre ni coordonnées, ni montants, ni données bancaires,
> ni contrats signés. Une vraie connexion pourra être ajoutée plus tard.

---

## 3. Ajouter un procès-verbal (PV)

### Sur github.com (le plus simple)

1. Ouvrir le fichier `_modeles/modele-pv.md`, cliquer sur l'icône **Copier** (« Copy raw file »).
2. Aller dans le dossier `_pv`, cliquer sur **Add file → Create new file**.
3. Nommer le fichier avec la date de la réunion : **`AAAA-MM-JJ-reunion.md`**
   (exemple : `2027-01-15-reunion.md`). Pas d'espaces ni d'accents dans le nom.
4. Coller le modèle, puis remplir :
   - en haut, entre les deux lignes `---` : `title`, `date` (format `AAAA-MM-JJ`), `type_reunion`, `statut` ;
   - en dessous : présences, ordre du jour, décisions, actions.
5. En bas de page, cliquer sur **Commit changes** avec un message du type « Ajout PV du 15/01/2027 ».

Le PV apparaît automatiquement dans la liste de la page **Procès-verbaux**, trié par date.

### Bonnes pratiques

- Publier le PV **après son approbation** (ou indiquer `statut: "Projet"` en attendant).
- Ne pas publier d'informations privées : adresses, numéros de téléphone personnels,
  données bancaires, informations médicales ou sur la vie privée des membres.
- Pour corriger un PV déjà publié, modifier simplement le fichier (icône crayon ✏️).

---

## 4. Modifier une page

1. Ouvrir le fichier sur github.com (par exemple `evenements/index.md`).
2. Cliquer sur l'icône crayon ✏️ (**Edit this file**).
3. Modifier le texte, puis **Commit changes**.

Petit mémo Markdown :

```markdown
## Un titre de section
**texte en gras**, *texte en italique*
- un élément de liste
[texte du lien](https://adresse.be)

| Colonne 1 | Colonne 2 |
|-----------|-----------|
| valeur    | valeur    |
```

Ne pas effacer le bloc entre les deux lignes `---` tout en haut de chaque fichier :
il contient le titre et l'adresse de la page.

---

## 5. Mettre le site en ligne avec GitHub Pages

À faire **une seule fois**, après avoir créé le dépôt sur GitHub et y avoir envoyé ces fichiers :

1. Sur la page du dépôt, aller dans **Settings** (Paramètres).
2. Dans le menu de gauche, cliquer sur **Pages**.
3. Sous **Build and deployment** :
   - **Source** : *Deploy from a branch* ;
   - **Branch** : `main` et dossier `/ (root)`, puis **Save**.
4. Attendre 1 à 2 minutes et rafraîchir : l'adresse du site s'affiche en haut
   (du type `https://<nom-du-compte>.github.io/<nom-du-depot>/`).

Le dépôt doit être **public** pour utiliser GitHub Pages avec un compte gratuit.

Pour suivre la publication : onglet **Actions** du dépôt (une coche verte = site à jour,
une croix rouge = erreur, souvent une faute de frappe dans le bloc `---` en haut d'un fichier).

---

## Appli sur téléphone (PWA)

Le site s'installe comme une application, gratuitement, sans App Store ni Play Store.

- Mode d'emploi pour les membres : page **`/installer/`** du site (lien dans l'espace comité et en bas de page).
- L'icône ouvre l'**espace comité**. Pour changer : `_config.yml`, rubrique `appli`, ligne `page_de_demarrage`.
- Hors ligne : les pages déjà ouvertes restent lisibles sans réseau (fichier `sw.js`, rien à modifier).
- Icônes : `assets/images/appli/` (tirées du logo). Carte d'identité de l'appli : `manifest.webmanifest`.
- **Connexion des membres (plus tard)** : si on protège l'espace comité (par ex. Cloudflare Access),
  l'appli continue de marcher. Le service worker ne garde jamais en mémoire une page de connexion,
  et il suffit de changer `page_de_demarrage` si l'espace déménage.

### Notifications push (OneSignal, gratuit)

**Mise en place (une seule fois)**

- Sur onesignal.com : *New App* > *Web*, type **Typical Site**.
- *Site URL* : `https://max-moor.github.io` (sans `/CCWH`). Icône : `assets/images/appli/icone-192.png`.
- Ne pas télécharger leurs fichiers de service worker : le site a déjà le sien (`sw.js`), branché sur OneSignal.
- Copier l'**App ID** (*Settings* > *Keys & IDs*) dans `_config.yml`, ligne `app_id` de la rubrique `onesignal`.
- Le bouton « Activer les notifications » apparaît alors dans l'espace comité.
- iPhone : il faut d'abord **installer l'appli** (iOS 16.4 ou plus), puis l'ouvrir et toucher le bouton.

**Envoyer une notification**

- onesignal.com > l'appli CCWH > **Messages** > **New Message** > **New Push**.
- *Audience* : **Subscribed Users** (tous les abonnés).
- Écrire un **titre** court et le **message** (ex. « Réunion jeudi 20h, salle X »).
- *Launch URL* (facultatif) : la page à ouvrir, ex. `https://max-moor.github.io/CCWH/pv/`.
- **Send to Test Device** pour essayer, puis **Review and Send**.
- Pas de données personnelles dans les messages.

### Rappels automatiques la veille

- Chaque jour vers 18h, GitHub envoie une notification pour chaque événement du lendemain (`_data/agenda.yml`).
- **À faire une seule fois** : dans OneSignal, *Settings* > *Keys & IDs*, copier la **REST API Key**.
- Sur github.com : dépôt > *Settings* > *Secrets and variables* > *Actions* > **New repository secret**.
  Nom : `ONESIGNAL_REST_API_KEY`, valeur : la clé copiée. Ne jamais la mettre dans un fichier du site.
- Essayer : onglet **Actions** > « Rappels de l'agenda » > **Run workflow** (case « test » cochée).
- Sans ce secret, rien n'est envoyé (aucune erreur).

### Itinéraire, compte à rebours, hors ligne

- Chaque événement à venir a des boutons **Itinéraire** (Google Maps) et **Waze**, calculés à partir du `lieu`.
  Mettre l'adresse la plus complète possible.
- Le **compte à rebours** du prochain rendez-vous s'affiche en haut de l'agenda et de l'espace comité.
- **Hors ligne** : l'agenda, la galerie et les pages déjà ouvertes restent lisibles ; un bandeau jaune le signale.

### Galerie photos

- Envoyer les photos dans `assets/images/photos/` (format `.jpg`, moins de 500 Ko chacune).
- Dans `_data/agenda.yml`, sous l'événement, ajouter `photos:` (une ligne `- fichier:` par photo)
  ou `album:` (lien vers un album partagé). Elles apparaissent sur l'agenda et sur `/galerie/`.
- Site public : seulement des photos de groupe ou de cortège, avec l'accord des personnes reconnaissables.

### Présences et covoiturage (version provisoire)

En attendant une vraie connexion des membres, les réponses passent par un **Google Form privé** du comité :
rien n'est publié sur le site.

1. Créer un Google Form « Présences CCWH » avec ces questions :
   - **Événement** (réponse courte), rempli automatiquement par le site ;
   - **Prénom** (réponse courte) ;
   - **Je viens ?** (choix : Oui / Non / Peut-être) ;
   - **Covoiturage** (choix : Je propose des places / Je cherche une place / Pas besoin) ;
   - **Places libres** et **Départ de** (village), facultatifs.
2. Menu ⋮ > **Obtenir le lien prérempli** : écrire « TEST » dans *Événement*, puis *Obtenir le lien*.
   Le lien contient `entry.123456789=TEST` : noter `entry.123456789`.
3. Dans `_config.yml`, rubrique `presences` : `formulaire` = le lien qui se termine par `/viewform`,
   `champ_evenement` = `entry.123456789`.
4. Les réponses arrivent dans l'onglet *Réponses* du Form (ou une Google Sheet), visible par le comité seulement.

Le bouton « Présence et covoiturage » apparaît alors sous chaque événement à venir.

---

## 6. Changer le menu ou le titre du site

Ouvrir `_config.yml` :

- `title` et `description` : nom et présentation du site ;
- `email` : adresse de contact affichée en bas de page ;
- `header_pages` : la liste (et l'ordre) des onglets du menu.

---

## 7. Prévisualiser le site sur son ordinateur (facultatif)

Réservé à ceux qui veulent tester avant de publier. Il faut Ruby installé, puis :

```bash
bundle install
bundle exec jekyll serve
```

Le site est alors visible sur <http://localhost:4000>.

---

## 8. Qui gère ce site ?

| Rôle | Personne |
|---|---|
| Responsable du site | [À compléter] |
| Publication des PV (secrétaire) | [À compléter] |
