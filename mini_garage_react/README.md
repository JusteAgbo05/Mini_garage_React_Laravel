# Mini Garage - Frontend React

Interface utilisateur de l'application Mini Garage, développée avec React et Vite. Elle consomme l'API REST Laravel (`mini_garage`) pour la gestion des véhicules, réparations et techniciens d'un garage automobile.

## Stack technique

- **React** (composants fonctionnels, hooks)
- **Vite** : bundler et serveur de développement
- **React Router DOM** : gestion de la navigation
- **Axios** : communication avec l'API backend
- **Bootstrap 5** : mise en forme de l'interface

## Fonctionnalités

- **Authentification** : connexion et déconnexion via jeton Sanctum, gérée par un contexte React (`AuthContext`).
- **Gestion des véhicules** : affichage, ajout, modification et suppression des fiches véhicules.
- **Gestion des réparations** : suivi des interventions, association des techniciens.
- **Gestion des techniciens** : gestion des profils techniciens.
- **Protection des routes** : accès aux pages restreint aux utilisateurs authentifiés.

## Structure du projet

```
src/
├── components/        # Composants réutilisables
├── context/            # AuthContext (authentification)
├── pages/               # Vues principales (Login, Dashboard, Vehicules, etc.)
├── services/           # Configuration Axios et appels API
└── App.jsx               # Point d'entrée, définition des routes
```

## Lien avec le backend

Cette application communique exclusivement via des requêtes HTTP authentifiées avec l'API Laravel disponible dans le dépôt `mini_garage`. Le jeton d'authentification est transmis dans l'en-tête `Authorization: Bearer` à chaque requête protégée.

## Auteur

Projet réalisé par Juste Vivien Agbo dans le cadre de la formation OIF DCLIC.
