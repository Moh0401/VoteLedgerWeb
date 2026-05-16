# Documentation Technique - VoteLedger Interface

## Aperçu du projet
VoteLedger Interface est une application web frontend développée en Angular 21, conçue pour interagir avec une infrastructure de vote basée sur la blockchain. Son objectif est de fournir une interface utilisateur riche pour visualiser l'état du réseau (noeuds), les statistiques de vote en temps réel et vérifier cryptographiquement les bulletins.

## Pile Technologique (Tech Stack)
- **Framework Frontend :** Angular v21.2
- **Langage principal :** TypeScript v5.9
- **Cartographie :** Leaflet v1.9 (pour l'affichage des bureaux de vote et nœuds sur la carte)
- **Gestion des états et flux :** RxJS
- **Tests :** Vitest (Tests unitaires)
- **Gestionnaire de paquets :** npm

## Architecture de l'application
- **Composants (Components) :** 
  - `DataComponent` : Responsable de l'affichage des statistiques en direct (taux de participation, métriques de la blockchain).
  - Composant de carte (Leaflet) : Localise et suit l'état des bureaux de vote individuels.
  - Composant de vérification : Interface pour rechercher et afficher les preuves cryptographiques et les résultats d'audit.
- **Services (Services) :**
  - `LiveDataService` : Interagit avec l'API backend pour récupérer les analyses de vote, la participation et les métriques des noeuds.
  - `VerificationService` (en cours de dev) : Gère la logique de vérification cryptographique et la communication avec les smart contracts/backend.

## Installation et Lancement en local

### Prérequis
- Node.js (version LTS recommandée)
- npm (version 11.x ou supérieure)
- Angular CLI (`npm install -g @angular/cli`)

### Étapes d'installation
1. Cloner le dépôt : `git clone <URL_DU_REPO>`
2. Accéder au répertoire : `cd voteledger-interface-main`
3. Installer les dépendances : `npm install`
4. Démarrer le serveur de développement : `ng serve`
5. Ouvrir le navigateur à l'adresse `http://localhost:4200/`

## Scripts disponibles
- `npm start` : Démarre le serveur local de développement.
- `npm run build` : Compile le projet pour la production dans le dossier `dist/`.
- `npm test` : Lance la suite de tests unitaires avec Vitest.

## Gestion des flux de données
L'application consomme des données en direct depuis les services backend en utilisant des Observables via RxJS pour s'assurer que l'interface reflète toujours l'état réel et actuel de l'élection et de la blockchain (statistiques des noeuds, transactions par seconde, intégrité des blocs).
