# Portfolio - Finance Personnelle avec Nuxt.js

Ce projet est une application de gestion de finances personnelles développée avec **Nuxt.js** (basé sur Vue.js 3), suivant une architecture full-stack et modulaire. L'objectif est de fournir un tableau de bord complet pour le suivi des transactions, des budgets et des objectifs d'épargne.

## Implémentations et Compétences Techniques Démontrées

### 1. **Architecture et Configuration du Projet**
*   **Initialisation d'un projet Nuxt 3** : Mise en place de l'environnement de développement, incluant la structure des répertoires, la configuration TypeScript (`tsconfig.json`), et la gestion des dépendances avec `npm`.
*   **Qualité de Code** : Intégration d'**ESLint** et **Prettier** pour garantir la cohérence et la maintenabilité du code via le linting et le formatage automatique.
*   **Gestion des versions** : Structuration de l'historique du projet avec **Git** en utilisant des commits atomiques et la convention "Conventional Commits" pour une meilleure lisibilité.

### 2. **Backend et Base de Données**
*   **Base de Données et ORM** : Intégration de **Drizzle ORM**, un ORM TypeScript "headless", pour une interaction sécurisée et typée avec une base de données SQL.
*   **Modélisation des Données** : Définition des schémas de données, des relations (one-to-many, many-to-many), et gestion des migrations via des snapshots Drizzle.
*   **API RESTful** : Développement de l'API backend en utilisant les routes intégrées de Nuxt (`server/api`), organisées par ressource (comptes, transactions, budgets, etc.) en respectant les principes REST.
*   **Design Pattern** : Implémentation d'une architecture back-end suivant le pattern **Repository** et **Service**. La couche de services contient la logique métier, tandis que la couche de dépôts gère l'accès et la manipulation des données.

### 3. **Frontend et UI**
*   **Composition API de Vue.js 3** : Développement d'une interface utilisateur réactive et modulaire avec la Composition API de Vue 3.
*   **Composants Réutilisables** : Création d'une librairie de composants UI, incluant des formulaires dynamiques, des filtres, des graphiques (via `chart.js`) et des éléments de tableau de bord.
*   **Gestion de l'État Centralisée** : Utilisation de **Pinia** (le store officiel de Nuxt 3) pour une gestion d'état robuste et prévisible à travers l'application (ex: `transaction.store.ts`, `user.store.ts`).
*   **Composables** : Création de `composables` Vue 3 (ex: `useTransactionFilter`, `useZodForm`) pour encapsuler et réutiliser la logique métier et réactive, favorisant un code propre et découplé.
*   **Styling avec Tailwind CSS** : Utilisation de **Tailwind CSS** en mode "utility-first" pour construire une interface utilisateur personnalisée, moderne et responsive.

### 4. **Validation et Partage de Code**
*   **Validation de Schémas avec Zod** : Mise en place de la validation des données avec **Zod**. Les schémas sont utilisés à la fois côté client pour les formulaires et côté serveur pour sécuriser les points d'entrée de l'API, garantissant ainsi l'intégrité des données.
*   **Code Isomorphe** : Structuration du projet pour permettre le partage de code (types, schémas de validation, DTOs) entre le backend et le frontend, ce qui réduit la duplication de code et améliore la maintenabilité.

Ce projet illustre la mise en œuvre de pratiques de développement modernes pour une application web full-stack, en mettant l'accent sur une architecture logicielle solide, la qualité du code et une expérience utilisateur soignée.
