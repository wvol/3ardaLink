# README de référence pour la transmission

Copie du README local de 3ardaLink, avec identifiants et références de paiement masqués. Ce fichier peut décrire une étape antérieure à la version locale 2.0.39. Pour les instructions à jour, lire aussi `HANDOVER.md` et `DEPLOYMENT.md`.

# ITsup / 3ardaLink
Node.js 24, aucune dépendance. Lancer depuis le dossier avec un compte dédié et une clé aléatoire conservée dans le gestionnaire de secrets de l’hébergeur.

    export ADMIN_EMAIL="admin@example.com"
    export ADMIN_PASSWORD="[secret à générer hors du dossier de transmission]"
    export COOKIE_SECURE=1
    export PUBLIC_URL="https://example.com/3ardaLink/"
    node server.mjs

Le premier lancement crée l’administrateur si l’adresse est nouvelle. Ouvrir /3ardaLink/#admin et utiliser ce compte. Les clients s’inscrivent sur /3ardaLink/#inscription. Les comptes sont propres à la plateforme 3ardaLink.

PORT vaut 3000 par défaut. DB doit désigner en production un fichier SQLite persistant hors racine publique, sauvegardé et accessible uniquement au service. Ne jamais exposer directement le dossier du serveur. Exemple Nginx dans le serveur HTTPS existant, en conservant le chemin

    location ~* ^/3ardalink(?:/|$) { proxy_pass http://127.0.0.1:3000; }

Le client conçoit sa carte, la commande au tarif affiché (1 900 DA par défaut) puis la publie lui-même. ITsup vérifie manuellement le règlement externe pendant la commande. Le lien reste inaccessible aux invités avant publication. Les liens nominatifs et commun restent stables après une mise à jour.

Les notifications sont créées à la commande, à la validation, à la publication et pour chaque réponse ou mot privé. Configurer RESEND_API_KEY et MAIL_FROM avec un expéditeur vérifié ainsi que PUBLIC_URL avec la racine HTTPS de 3ardaLink, barre finale incluse. Les nouveaux messages partent automatiquement via Resend quand le service est configuré. Sinon ils restent en attente. Les échecs et les anciens messages en attente se relancent manuellement dans E-mails. En HTTP local, omettre COOKIE_SECURE.

Les liens privés historiques restent accessibles et permettent de rattacher une invitation à un compte connecté. ADMIN_KEY permet, si configuré, de traiter les commandes historiques non rattachées sous /3ardaLink/#admin-historique. Les commandes créées depuis les espaces client et admin utilisent le nouveau flux.

Avant ouverture publique, configurer la limitation de débit, la durée de conservation, les mentions légales et la politique de confidentialité ITsup. Tester sur le domaine final.

Great Vibes sous licence OFL jointe. Photos Unsplash sous licence Unsplash (https://unsplash.com/license), identifiants images.unsplash.com/photo- suivis de 1519741497674-611481863552, 1511285560929-80b456fea0bc, 1519225421980-715cb0215aed et 1515934751635-c81c6bc9a2d8.

La vitrine utilise des visuels éditoriaux générés pour 3ardaLink. Les six photos d’occasions et l’image d’accueil sont servies en WebP. Manrope et Playfair Display sont auto-hébergées sous licence OFL, avec leurs licences dans editorial/.

Le tableau de bord compte une ouverture au premier dévoilement de la carte par chargement du lien public, ou à son affichage pour une carte directe. Rejouer dans le même affichage ne compte pas, recharger et ouvrir à nouveau compte. Le suivi commence à la mise en service de la fonctionnalité.

Les rendez-vous utilisent le fuseau Africa/Algiers. L’ajout au calendrier télécharge un fichier iCalendar. L’invité doit confirmer son import dans une application compatible.

Le serveur normalise les variantes de casse de /3ardaLink/ en préservant les paramètres. Le lien de signature utilise https://itsup-dz.com/3ardalink. L’hébergeur doit transmettre les variantes au même service.

Dans Administration, Tarifs et promos définit le prix en dinars entiers. Un code par commande, à montant fixe ou en pourcentage, avec période facultative en heure algérienne, seuil, plafond et limite par compte. La remise fidélité est facultative. Les réductions cumulées appliquent la fidélité en premier. Le montant final est arrondi au dinar et enregistré dans billing à la commande. Les anciennes commandes conservent le tarif historique. Une commande gratuite reste soumise à validation. La table events conserve son ancien champ amount pour compatibilité, consulter billing.total pour le prix effectif.

Les modèles d’e-mails gèrent les prochains envois. Ils n’altèrent pas les messages déjà en file d’attente.

## Catalogue et e-mails

L’accueil propose une seule rangée défilante. Le catalogue complet se trouve sous #catalogue. Les compositions des cartes photo et des illustrations algériennes se trouvent dans atelier.js et atelier.css. Les illustrations de la collection algérienne et les trois nouveaux décors de naissance ont été créés avec Magnific.

L’éditeur #admin/templates permet de personnaliser sept notifications, avec cinq habillages, une vue HTML et un aperçu sur données fictives. Les liens {espace} et {lien} se placent dans le texte et sont convertis automatiquement en boutons. Utiliser des images HTTPS accessibles aux destinataires. Le serveur filtre le code HTML grâce à sanitize-html intégré dans sanitizer.cjs (licences jointes). Ne pas modifier directement ce fichier généré.

Le bouton de test met un message en file pour le compte administrateur connecté. Vérifier son statut dans E-mails. Les douze dernières versions sont accessibles pour chaque notification. Une version restaurée doit être enregistrée. Les anciens modèles texte sont repris automatiquement. Sauvegarder la base avant démarrage pour permettre un retour arrière.

## Éditions de saison et arabe

Les six illustrations de la série de saison ont été réalisées avec Magnific. Les liens de démonstration acceptent une langue, par exemple #demo/hilal/ar et #demo/maghreb/ar. Les polices Amiri, Noto Naskh Arabic, Aref Ruqaa et Tajawal sont hébergées localement avec leurs licences OFL dans editorial/.

Le champ namesAr contient la graphie arabe choisie par le client. La transcription proposée est calculée localement et doit être relue, notamment pour les titres libres et les patronymes. Les noms initiaux restent disponibles en français et en anglais. Les messages personnels déjà enregistrés sont conservés. Pour récupérer la nouvelle proposition arabe, utiliser « Rétablir le texte proposé » dans la langue correspondante.

Le logo de pied de page des nouvelles notifications HTML est servi depuis editorial/logo.png. PUBLIC_URL doit donc être accessible au lecteur de messagerie.

## Parcours 1.9

Création en six étapes depuis #creation. Rideau accepte un glissement horizontal de 29 % de la largeur ou le bouton d’ouverture. Les anciens effets Rubans et Cascade utilisent désormais Rideau. Rosace révèle le contenu depuis le centre. Les clients peuvent masquer les réponses, le livre d’or, le compte à rebours, la carte ou le calendrier.

Le numéro BaridiMob figure dans les sources privées et doit être vérifié auprès du propriétaire du compte. Activez Gifty depuis #admin/pricing en important votre QR PNG ou JPG vérifié. Gifty est indisponible sans QR. Une preuve JPG, PNG ou PDF de 3 Mo maximum peut être jointe ou remplacée jusqu’à validation. Seuls le compte concerné et l’administration peuvent la consulter. Les preuves sont en base SQLite, à inclure dans la politique de conservation et de sauvegarde. Vérifier le compte bancaire ou le relevé Gifty indépendamment du document avant validation. La validation crée le lien et une notification interne, puis met en file l’e-mail. La publication reste volontaire.
