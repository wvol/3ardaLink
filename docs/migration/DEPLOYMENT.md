# DEPLOYMENT

## État des informations

Le dernier paquet local examiné est `output/3ardaLink-N0C-2.0.39.zip`. Le guide `work/release239/INSTALLATION.html` cible N0C/PlanetHoster et le chemin `https://itsup-dz.com/3ardaLink/`. L’utilisateur affirme que le projet est déjà en production. La topologie, les chemins et la version effectivement déployés ne sont pas vérifiés ici. Le guide est une proposition d’installation, pas une preuve de configuration active.

## Exigences techniques issues du code

- Node.js 24 recommandé, ou 22.13+ si `node:sqlite` est disponible.
- Application derrière HTTPS, chemin `/3ardaLink/` conservé. `PUBLIC_URL` pointe vers l’URL publique avec barre finale.
- Fichier SQLite persistant dans un dossier privé hors de la racine publique. `DB` peut désigner explicitement la base existante. Sauvegarder code, base et fichiers annexes avant toute mise à jour.
- Variables sensibles via gestionnaire de secrets ou fichier privé. Les noms relevés sont `ADMIN_EMAIL`, `ADMIN_PASSWORD` pour l’amorçage administrateur, `COOKIE_SECURE`, `PUBLIC_URL`, `DB`, `HOST`, `PORT`, `RESEND_API_KEY`, `MAIL_FROM`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `TRUST_PROXY`, `ADMIN_KEY`. N’insérer aucune valeur réelle dans un transfert.
- Le point d’entrée N0C est `app.js` à la racine de l’archive. Les fichiers du site sont dans `site/`.
- Le schéma SQLite est appliqué au démarrage. Une mise à jour nécessite une sauvegarde cohérente et un retour arrière code + base si nécessaire.
- La vitrine et les vœux sont exposés sur le domaine public. Les invitations publiées utilisent des liens dédiés, privés et hors indexation.

## Procédure de reprise recommandée

Comparer l’archive locale au déploiement existant. Relever le chemin de la base sans afficher son contenu sensible. Sauvegarder le site et la base arrêtée. Valider la compatibilité Node et les variables avec l’hébergeur. Mettre à jour uniquement l’application concernée, puis contrôler connexion, anciennes invitations, création, paiement manuel, publication et e-mails. Ne pas écraser la base en production avec une base d’aperçu.
