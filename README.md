# FloraDesk — gestion de pépinière & météo agricole

Application web qui aide une pépinière à gérer son inventaire de plantes et à consulter la météo de sa ville pour adapter l'arrosage.

## Fonctionnalités

- Tableau de bord avec 3 indicateurs : nombre de références, quantité totale, valeur du stock (DH)
- Inventaire en grille de cartes : ajout, modification, suppression (avec confirmation)
- Badge « Stock critique » quand la quantité est inférieure ou égale à 5
- Validation des formulaires par expressions régulières (en temps réel et à l'envoi)
- Recherche par nom commun ou nom scientifique, filtre par catégorie, tri
- Météo par ville via Open-Meteo (sans clé API), avec conseil d'arrosage

## Technologies

- HTML5 sémantique
- CSS (variables, Flexbox, Grid)
- JavaScript ES6+ (vanilla, sans framework)
- API Open-Meteo (géocodage et prévisions)

## Captures d'écran

_À ajouter : 375px, 768px, 1440px._

## Lancer le projet

1. Cloner le dépôt :
   ```bash
   git clone <url-du-depot>
   cd floradesk
   ```
2. Ouvrir `index.html` dans un navigateur, ou lancer un serveur local :
   ```bash
   npx serve .
   ```

Aucune installation de dépendances n'est nécessaire.

## Structure du projet

```
floradesk/
├── index.html
├── README.md
├── .gitignore
├── data/
│   └── plants.json
└── css/
    └── styles.css
```

## Auteur
Anas Laamim

Projet réalisé dans le cadre du Sprint 3 (YouCode).
