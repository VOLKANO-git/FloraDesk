# 🌿 FloraDesk — gestion de pépinière & météo agricole

FloraDesk est une application web qui aide une pépinière à gérer son inventaire de plantes et à consulter la météo de sa ville pour adapter l'arrosage. Elle est écrite en HTML, CSS et JavaScript vanilla, sans framework ni dépendance.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Aperçu](#aperçu)
- [Technologies](#technologies)
- [Lancer le projet](#lancer-le-projet)
- [Structure du projet](#structure-du-projet)
- [Format des données](#format-des-données)
- [Validation des formulaires](#validation-des-formulaires)
- [Accessibilité](#accessibilité)
- [Design responsive](#design-responsive)
- [Limites connues et pistes d'amélioration](#limites-connues-et-pistes-damélioration)
- [Auteur](#auteur)

## Fonctionnalités

### Inventaire

- **Tableau de bord** avec 3 indicateurs mis à jour en direct : nombre de références, quantité totale et valeur du stock (en DH).
- **Grille de cartes** pour l'inventaire : chaque plante affiche son nom, son nom scientifique, sa catégorie, son exposition, sa quantité, son prix et une image optionnelle.
- **Ajout** d'une plante via un formulaire dédié.
- **Modification** d'une plante : le formulaire est prérempli, son titre et son bouton changent, et un bouton « Annuler » permet de revenir à l'ajout.
- **Suppression** avec demande de confirmation.
- **Badge « Stock critique »** affiché sur les cartes dont la quantité est inférieure ou égale à 5.
- **Validation par expressions régulières**, en temps réel pendant la saisie et à l'envoi du formulaire.
- **Protection contre l'injection HTML** : les valeurs saisies sont échappées avant d'être affichées.

### Interface prévue

L'interface contient déjà les éléments suivants, dont la logique JavaScript reste à brancher dans `js/app.js` :

- **Recherche** par nom commun ou nom scientifique.
- **Filtre** par catégorie et **tri** (nom, prix, quantité).
- **Météo par ville** via l'API [Open-Meteo](https://open-meteo.com/) (géocodage et prévisions, sans clé API), avec un conseil d'arrosage adapté.

## Aperçu

 captures d'écran en 375 px (mobile), 768 px (tablette) et 1440 px (bureau)._
 
## Technologies

- **HTML5** sémantique (`aside`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** : variables CSS, Flexbox, Grid, media queries
- **JavaScript ES6+** vanilla, organisé en modules (`import` / `export`)
- **API Open-Meteo** : géocodage et prévisions météo, sans clé

## Lancer le projet

Le projet utilise des modules ES et charge un fichier JSON avec `fetch`. Il doit donc être servi par un serveur local : l'ouverture directe de `index.html` (protocole `file://`) ne fonctionne pas.

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/VOLKANO-git/FloraDesk.git
   cd FloraDesk
   ```
2. Lancer un serveur local, au choix :
   ```bash
   npx serve .
   ```
3. Ouvrir l'adresse affichée dans le terminal (par exemple `http://localhost:3000` ou `http://localhost:8000`).

Aucune installation de dépendances n'est nécessaire. Avec VS Code, l'extension **Live Server** convient aussi.

## Structure du projet

```
FloraDesk/
├── index.html          # Page unique : tableau de bord, météo, inventaire, formulaire
├── README.md
├── .gitignore
├── css/
│   └── styles.css      # Styles, variables, mise en page responsive
├── data/
│   └── plants.json     # Jeu de données initial de plantes
└── js/
    ├── app.js          # Point d'entrée : événements, ajout, modification, suppression
    ├── data.js         # État des plantes, opérations CRUD, règles de validation
    └── ui.js           # Rendu : cartes, indicateurs, erreurs, remplissage du formulaire
```

### Rôle de chaque module JavaScript

| Fichier | Responsabilité |
| --- | --- |
| `js/data.js` | Charge `plants.json`, convertit les champs en français, expose `ajouter`, `modifier`, `supprimer`, `trouver` et `valider`. |
| `js/ui.js` | Affiche la grille et les indicateurs (`afficher`), gère les messages d'erreur (`erreur`) et préremplit le formulaire (`remplir`). |
| `js/app.js` | Relie le tout : soumission du formulaire, validation en direct, clics sur « Modifier » et « Supprimer ». |

## Format des données

Le fichier `data/plants.json` contient un objet avec un tableau `plants` :

```json
{
  "plants": [
    {
      "id": "1",
      "name": "Menthe",
      "scientificName": "Mentha spicata",
      "category": "Aromatique",
      "exposition": "Mi-ombre",
      "quantity": 24,
      "price": 15.5,
      "image": "https://exemple.com/menthe.jpg"
    }
  ]
}
```

**Catégories disponibles :** Intérieur, Aromatique, Arbre fruitier, Succulente, Plante d'intérieur, Plante ornementale.

**Expositions disponibles :** Plein soleil, Mi-ombre, Lumière indirecte, Ombre.

## Validation des formulaires

| Champ | Règle | Message affiché |
| --- | --- | --- |
| Nom | 2 à 40 lettres, espaces, apostrophes et tirets acceptés (obligatoire) | « Entre 2 et 40 lettres. » |
| Nom scientifique | Format `Genre espèce`, ou vide | « Format : Genre espèce (ex. Mentha spicata). » |
| Quantité | Entier de 0 à 9999 | « Nombre entier, de 0 à 9999. » |
| Prix unitaire | Nombre positif avec 2 décimales maximum | « Prix en DH (ex. 15 ou 15.50). » |
| Image | Lien `https://` complet, ou vide | « Lien https complet, ou laisser vide. » |

## Accessibilité

- Lien d'évitement « Aller à l'inventaire » pour la navigation au clavier.
- Champs associés à leur `label`, avec messages d'aide et d'erreur reliés par `aria-describedby`.
- Attribut `aria-invalid` mis à jour dynamiquement sur les champs en erreur.
- Zones dynamiques annoncées aux lecteurs d'écran avec `aria-live`.
- Indicateur de focus visible sur tous les éléments interactifs.

## Design responsive

L'approche est mobile d'abord, avec trois points de rupture :

| Largeur | Mise en page |
| --- | --- |
| < 768 px | Une colonne, navigation en haut. |
| ≥ 768 px | Indicateurs sur 3 colonnes, grille de plantes sur 2 colonnes. |
| ≥ 1024 px | Barre latérale fixe à gauche, contenu à droite. |
| ≥ 1440 px | Grille de plantes sur 3 colonnes. |

## Limites connues et pistes d'amélioration

- **Les données ne sont pas conservées** : les ajouts, modifications et suppressions vivent en mémoire et disparaissent au rechargement de la page. Une sauvegarde avec `localStorage` serait la prochaine étape logique.
- Brancher la **recherche**, le **filtre par catégorie** et le **tri**, dont l'interface est déjà en place.
- Brancher le module **météo** (appels Open-Meteo et conseil d'arrosage).
- Ajouter des captures d'écran et quelques tests de la logique de validation.

## Auteur

**Anas Laamim**

Projet réalisé dans le cadre du Sprint 3 (YouCode).