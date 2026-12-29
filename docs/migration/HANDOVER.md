# HANDOVER

## Reprise immédiate

Le projet est 3ardaLink, propriété d’ITsup DZ, application d’invitations numériques avec vitrine, catalogue, création, paiements externes vérifiés manuellement, espace client et administration. Une section distincte fournit des cartes de vœux gratuites pour les fêtes annuelles. L’utilisateur affirme qu’il est en production et possède les sources. Le workspace examiné contient la version 2.0.39, dont le paquet local est `output/3ardaLink-N0C-2.0.39.zip`. La version active sur le domaine public n’a pas été confirmée.

Pour reprendre, commencer par `3ardaLink/README.md`, `work/release239/INSTALLATION.html`, `3ardaLink/schema.sql`, `3ardaLink/server.mjs`, `3ardaLink/platform.mjs`, puis les fichiers de l’interface. Consulter `HISTORY.md` pour l’historique complet 2.0.0–2.0.39.

Le dernier travail local a supprimé sept modèles des choix et recréé cinq modèles conservés. Le catalogue local contient 58 modèles. Les cartes retirées restent dans le code pour lire les invitations existantes. Les nouveaux modèles sont Feu de camp, Aux sources de Zamzam, Major de promo, La fête surprise et Parchemin. Une session précédente a vérifié les modèles en français, arabe et anglais et testé la création sur une base isolée. Aucun déploiement de ces changements sur le domaine public n’est établi.

Les priorités sont de déterminer l’état effectif de la production, protéger la base avant toute mise à jour, puis contrôler les parcours et la qualité visuelle des modèles sur le vrai domaine. Les règles de direction artistique et d’interface sont dans `PROJECT_CONTEXT.md` et `AGENTS.md`. Ne jamais transférer les secrets ni publier de données d’invités.

Ce dossier n’est pas un export intégral de l’ancien compte ChatGPT. Il reconstitue uniquement le contexte disponible dans cette conversation et les sources présentes dans le workspace.

Le dossier inclut `README.md`, copie assainie du README local, et `ENV.md`, explication des variables sans secrets.
