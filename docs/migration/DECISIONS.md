# DECISIONS

## Décisions constatées

- Conserver la plateforme pleine largeur et centrer le contenu interne des tableaux et menus sur ordinateur. Une limitation de largeur appliquée à toute la plateforme a été corrigée après retour utilisateur.
- Garder les modèles retirés disponibles dans le code pour permettre la lecture et la modification des invitations existantes. Depuis 2.0.39, sept modèles sont absents des choix du catalogue et de la création. Le serveur refuse leur sélection pour une nouvelle invitation et accepte leur conservation pour une invitation déjà enregistrée.
- Utiliser des scènes complètes avec cadre supérieur, zone centrale libre pour le texte et scène principale dans la partie basse. Les cartes 2.0.38 et les cinq couvertures 2.0.39 suivent cette composition. Les décors flottants insérés entre les sections d’accueil ont été supprimés à la demande de l’utilisateur.
- Gérer les cartes de vœux dans un parcours gratuit distinct, limité aux fêtes annuelles, avec lien à durée de vie de 90 jours.
- Vérifier manuellement les règlements externes BaridiMob ou Gifty. Aucun prélèvement bancaire intégré n’est décrit. Le QR Gifty est configurable par l’admin.
- Utiliser SQLite en stockage persistant privé et garder la base lors des mises à jour. Les migrations additives sont liées au schéma au démarrage.
- Envoyer les messages par SMTP lorsque configuré, sinon par Resend si configuré. Les messages non envoyés restent en file. Les modèles HTML sont filtrés par `sanitizer.cjs`.
- Servir la vitrine avec métadonnées et sitemap, tout en évitant l’indexation des liens d’invitations privées.

## Approches abandonnées

Panneau de changelog développé en bas de page, décoration flottante 3D entre sections, timbres trop visibles ou placés sur les blocs internes, coupures photographiques abruptes, premiers modèles gratuits hors fêtes annuelles et certaines anciennes cartes du catalogue. Ces changements reflètent des retours explicites, pas une règle générale pour toutes les futures créations.
