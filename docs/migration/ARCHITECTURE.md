# ARCHITECTURE

## Vue technique confirmée

Serveur Node.js utilisant le module natif `node:sqlite` et une base SQLite. Le paquet N0C déclare Node 22.13+ et recommande Node 24. Le serveur HTTP est `server.mjs`. Le point d’entrée de l’archive d’installation est un autre `app.js`, à la racine du paquet, qui charge `site/server.mjs`. Le `app.js` dans `site/` est le code de la vitrine. L’application n’utilise pas de framework frontal identifié. Le JavaScript et le CSS sont servis localement. Les modules CommonJS embarqués `nodemailer.cjs` et `sanitizer.cjs` sont accompagnés de leurs licences.

| Chemin | Rôle |
| --- | --- |
| `server.mjs` | HTTP, ressources statiques, partage, SEO, API historique, routage |
| `platform.mjs` | Comptes, sessions, espaces, commandes, paiement, notifications, modèles d’e-mails |
| `schema.sql` | Schéma SQLite et évolution additive des tables |
| `greetings.mjs`, `greetings.js`, `greetings.css` | Cartes de vœux côté serveur et navigateur |
| `app.js`, `storefront.js` | Vitrine et routes du navigateur |
| `workspace.js`, `workspace.css` | Éditeur, administration, compte client, catalogue et aperçus |
| `atelier.js`, `atelier.css` | Modèles et traitement des langues |
| `journey.js`, `journey.css` | Parcours de création, animations et adaptations graphiques |
| `studio.js`, `studio.css` | Fonctions de studio et d’administration |
| `editorial/` | Images, couvertures, aperçus sociaux et polices hébergées localement |
| `mail.mjs`, `promos.mjs` | E-mails et promotions |

Le schéma contient notamment événements, comptes, sessions, espaces, réponses, invités, livres d’or, ouvertures, tarifs, promotions, commandes, justificatifs, modèles d’e-mails et cartes de vœux. Vérifier le schéma exact avant toute migration. Les URL de partage et les réponses reposent sur la base existante. Une copie neuve du code sans cette base ne restaure pas les données de production.

## Sources de référence

`3ardaLink/README.md`, `3ardaLink/schema.sql`, `3ardaLink/server.mjs`, `3ardaLink/platform.mjs`, `work/release239/INSTALLATION.html`. Aucun schéma d’infrastructure de production n’a été constaté directement.
