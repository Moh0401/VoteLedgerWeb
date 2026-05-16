# VoteLedgerWeb
Voici un modèle de `README.md` complet et structuré pour le dépôt GitHub de ton application web **Angular** (l'interface publique et citoyenne de visualisation et d'audit de **VoteLedger**) :

---

# VoteLedger — Application Web Citoyenne (Angular)

Ce dépôt contient le code source de l'interface web grand public de **VoteLedger**, développée avec **Angular (v17+)**. Cette application web permet aux citoyens, aux journalistes et aux observateurs internationaux de consulter, rechercher et auditer en temps réel l'intégrité des Procès-Verbaux (PV) de vote en comparant directement les résultats officiels centralisés avec les preuves immuables ancrées sur la blockchain.

L'interface met l'accent sur la clarté visuelle, la transparence des données et la détection instantanée des divergences de scrutin.

---

## 🚀 Fonctionnalités Principales

* **Moteur de Recherche de PV** : Recherche instantanée par numéro unique de bureau de vote avec affichage immédiat du taux d'intégrité cryptographique.
* **Tableau d'Audit Comparatif** : Visualisation croisée et transparente des voix par candidat : Données Terrain (Blockchain) vs Données Centrales (Serveurs CENI).
* **Système d'Alerte de Falsification** : Déclenchement automatique d'un statut visuel critique si une divergence de hachage ou de voix est détectée.
* **Cartographie Interactive des Scrutins** : Carte dynamique (propulsée par **Leaflet**) permettant de localiser géographiquement les bureaux de vote et de suivre visuellement l'état des intégrités par région/commune.
* **Pipeline Réseau Optimisé** : Utilisation de requêtes asynchrones parallèles (`forkJoin`) pour éliminer la latence d'affichage lors du chargement des audits complexes.

---

## 🛠️ Tech Stack

* **Framework** : Angular (v17+ utilisant les *Standalone Components*)
* **Gestion des Flux (Asynchronisme)** : RxJS (Pipelines de requêtes optimisés)
* **Cartographie** : Leaflet / @asymmetrik/ngx-leaflet
* **Styles** : CSS Moderne (Architecture modulaire, approche épurée et géométrique)

---

## 📦 Installation & Configuration

### Prérequis

* [Node.js](https://nodejs.org/) (v18.x ou v20.x recommandés)
* [Angular CLI](https://angular.dev/tools/cli) installé globalement (`npm install -g @angular/cli`)

### Instructions

1. Clôner le dépôt du projet :

```bash
git clone https://github.com/votre-username/voteledger-web.git
cd voteledger-web

```

2. Installer les dépendances Node :

```bash
npm install

```

3. Configurer l'environnement :
Modifie ou crée les fichiers d'environnement dans `src/environments/` pour y renseigner l'adresse de ton API Spring Boot :

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};

```

---

## 💻 Commandes de Développement

### Lancer le serveur de développement

Démarre l'application localement. Rends-toi ensuite sur `http://localhost:4200/`. Le projet se recharge automatiquement si tu modifies un fichier source.

```bash
ng serve

```

### Générer les builds de production

Compile l'application web dans le dossier `dist/` avec toutes les optimisations de performance (Tree-shaking, minification, Ahead-of-Time compilation).

```bash
ng build --configuration production

```

### Exécuter les tests

```bash
ng test

```

---

## 📁 Architecture Simplifiée du Projet

```text
src/
├── app/
│   ├── core/              # Services globaux, guards, interceptors, configuration API
│   │   └── services/      # ex: VerificationService (appels HTTP)
│   │
│   ├── features/          # Modules fonctionnels de l'application
│   │   ├── home/          # Écran d'accueil et barre de recherche principale
│   │   ├── verification/  # Composant d'audit complet (forkJoin, calculs de divergences)
│   │   └── maps/          # Interface de cartographie interactive avec Leaflet
│   │
│   ├── shared/            # Composants graphiques et pipes réutilisables (badges, loaders)
│   │
│   ├── app.component.ts   # Composant racine
│   └── app.routes.ts      # Définition des routes de l'application (Router Angular)
│
└── environments/          # Fichiers de configuration (Dev / Prod)

```

---

## 🔗 Connexion aux Endpoints API

L'application Angular consomme de manière optimisée les endpoints du backend Spring Boot :

* **`GET /api/verification/{pvNumber}`** : Renvoie le résumé de l'intégrité et le hash de validation blockchain.
* **`GET /api/verification/{pvNumber}/audit`** : Renvoie le rapport détaillé des voix et la comparaison des registres.
