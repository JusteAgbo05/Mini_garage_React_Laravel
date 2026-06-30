# Mini Garage

Application de gestion de garage automobile, développée dans le cadre du cours de développement web avancé OIF DCLIC. Le projet combine une API backend Laravel et une interface frontend React.

## Architecture

Le projet est composé de deux parties découplées :

- **`mini_garage/`** : API REST Laravel 12, sécurisée par Laravel Sanctum.
- **`mini_garage_react/`** : interface utilisateur React (Vite), consommant l'API via Axios.

Les deux applications communiquent exclusivement via des requêtes HTTP authentifiées ; aucune navigation directe n'existe entre elles.

## Fonctionnalités principales

- **Authentification** : connexion et déconnexion sécurisées via jeton Sanctum.
- **Gestion des véhicules** : création, consultation, modification et suppression des fiches véhicules.
- **Gestion des réparations** : suivi des interventions, association de techniciens à chaque réparation.
- **Gestion des techniciens** : gestion des profils et affectation aux réparations.
- **Tableau de bord** : vue d'ensemble des données après connexion.

## Stack technique

- **Backend** : Laravel 12, PHP 8.2, Sanctum, PHPUnit
- **Frontend** : React, Vite, Axios, React Router DOM, Bootstrap 5
- **Tests** : PHPUnit (fonctionnels et unitaires), Selenium IDE

## Tests et qualité

Le projet inclut une suite de tests PHPUnit (19 tests de fonctionnalités, 2 tests unitaires) ainsi que des scénarios Selenium IDE couvrant les flux d'authentification. Un audit de sécurité et une analyse de performance ont également été réalisés ; le détail est disponible dans le rapport d'activité associé.

## Auteur

Projet réalisé par Juste Vivien Agbo dans le cadre de la formation OIF DCLIC.
