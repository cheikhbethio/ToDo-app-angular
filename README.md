## 🧾 Description du projet

Cette application est une **Todo Liste avancée** développée avec **Angular 20** et **NgRx**.
Elle a pour objectif de démontrer la mise en place d’un **store global** moderne, structuré et maintenable, autour de trois entités métier principales :

* **Tâche (Task)** : un élément de la liste à faire, contenant un titre, une catégorie d’appartenance et un statut courant.
* **Catégorie (Category)** : un regroupement thématique des tâches (par exemple : “Personnel”, “Travail”, “Courses”, etc.).
* **Statut (Status)** : l’état d’avancement d’une tâche (par exemple : “À faire”, “En cours”, “Terminée”).

L’application repose sur une architecture **réactive**, **normalisée** et **basée sur le flux unidirectionnel de données** propre à NgRx.

---

### 🎯 Objectif principal

Le but du projet est d’illustrer comment concevoir une application Angular 20 propre, scalable et maintenable, en suivant les **bonnes pratiques NgRx modernes** (2024 – 2025) :

* Structuration claire du **store global** avec plusieurs slices d’état.
* Utilisation de **NgRx Entity** pour gérer efficacement les collections d’objets.
* Mise en place de **selectors composés** pour créer des vues enrichies à partir de plusieurs entités (ex. : une tâche affichant son nom de catégorie et son statut coloré).
* Gestion centralisée des effets asynchrones via **NgRx Effects** pour les appels API ou actions complexes.
* Respect des principes d’**immutabilité**, de **séparation des responsabilités** et de **prévisibilité de l’état**.

---

### 🧩 Architecture de l’état global

Le **store NgRx global** est organisé autour de trois “features” :

1. **Tasks (Tâches)**

   * Contient la liste de toutes les tâches.
   * Chaque tâche référence une catégorie (`categoryId`) et un statut (`statusId`).
   * Le slice gère les opérations de chargement, d’ajout, de modification et de suppression.

2. **Categories (Catégories)**

   * Contient l’ensemble des catégories disponibles.
   * Chaque catégorie définit un libellé et éventuellement une couleur.
   * Permet de regrouper visuellement les tâches.

3. **Statuses (Statuts)**

   * Représente les différents états possibles d’une tâche.
   * Chaque statut peut comporter un nom et une couleur distinctive.
   * Utilisé pour filtrer ou visualiser la progression globale.

Grâce à cette approche, l’état est **normalisé** (structure `ids` + `entities` fournie par NgRx Entity) et permet un accès direct aux objets via leurs identifiants sans duplication de données.

---

### ⚙️ Fonctionnement général

* Lors du lancement, l’application charge les trois entités principales (tâches, catégories, statuts) depuis une API ou une source locale.
* Le **store NgRx** centralise toutes les données ; les composants n’interagissent jamais directement avec les services, mais uniquement via **dispatch** d’actions et **sélecteurs** pour lire l’état.
* Les **Effects** gèrent les appels asynchrones et mettent à jour le store via des actions de succès ou d’échec.
* Les **selectors composés** permettent de fusionner les données entre entités (ex. : afficher une tâche enrichie avec le nom de sa catégorie et son statut associé).
* Les composants Angular observent l’état via le store et se mettent à jour automatiquement grâce à la réactivité RxJS.

---

### 🧠 Choix techniques et avantages

* **NgRx Entity** : simplifie la gestion des collections (CRUD), améliore les performances et évite les boucles `map` ou `filter` redondantes.
* **Selectors typés** : offrent une lecture claire, performante et testable de l’état.
* **Effets (Effects)** : isolent la logique métier asynchrone pour garder des reducers purs et déterministes.
* **Architecture modulaire** : chaque domaine (Tasks, Categories, Statuses) est autonome, testable et réutilisable.
* **DevTools NgRx** : permettent le time-travel debugging et la visualisation complète du flux d’actions.

Cette approche garantit une application plus **prévisible**, **maintenable**, et **facile à faire évoluer** (ajout de nouvelles entités ou relations, internationalisation, pagination, etc.).

---

### 🧩 Exemples d’usage typiques

* Afficher la liste complète des tâches avec leur catégorie et leur statut.
* Filtrer les tâches par catégorie ou par statut.
* Créer, modifier ou supprimer une tâche depuis le store sans jamais muter l’état directement.
* Charger dynamiquement les données de référence (catégories, statuts) au démarrage de l’application.
* Étendre la logique NgRx pour gérer de futures entités (utilisateurs, projets, priorités, etc.).

---

### 🧠 En résumé

Ce projet illustre une mise en œuvre **propre et moderne de NgRx** dans Angular 20, centrée sur trois entités reliées entre elles.
Il montre comment combiner :

* La **rigueur et la traçabilité de NgRx Store**,
* La **simplicité d’utilisation de NgRx Entity**,
* createfeature
* createActionGroup
* createEffect
* get selector from createfuture
* extraSelectors for additionnal selectors

Le résultat est une base solide pour toute application nécessitant une gestion complexe de données métier, un suivi précis des changements d’état et une architecture pérenne.

---

Souhaites-tu que je t’ajoute la section **“Architecture technique”** (pour décrire comment les fichiers NgRx sont organisés et interagissent entre eux, toujours sans code) ?
