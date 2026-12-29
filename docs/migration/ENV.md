# Variables d’environnement

## Rôle du fichier

Le point d’entrée N0C du paquet 2.0.39 charge `../3ardalink-data/3ardalink.env` par rapport au dossier de l’application. Ce fichier doit rester hors du dossier public. Les variables fournies par le panneau d’hébergement peuvent aussi être utilisées. Le fichier contient des secrets réels sur le serveur, mais **aucune valeur réelle n’est incluse dans cette transmission**. Le code N0C positionne par défaut `PUBLIC_URL`, `COOKIE_SECURE`, `DB` et `N0C_APP` si nécessaire. Le serveur direct `site/server.mjs` a un autre contexte de démarrage.

## Variables relevées dans les sources

| Nom | Usage confirmé |
| --- | --- |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Amorçage d’un compte administrateur neuf. La modification de ces valeurs ne réinitialise pas un compte existant. |
| `PUBLIC_URL` | Adresse HTTPS publique de la plateforme, avec barre finale. Sert aux liens, métadonnées et e-mails. |
| `DB` | Chemin de la base SQLite persistante. Dans le paquet N0C, chemin privé par défaut vers `../3ardalink-data/site.sqlite`. |
| `COOKIE_SECURE` | Définir à `1` sous HTTPS pour ajouter le drapeau Secure au cookie de session. |
| `HOST`, `PORT` | Adresse et port d’écoute de l’application Node. Le serveur direct utilise `127.0.0.1` et `3000` par défaut. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | Serveur SMTP. Quand `SMTP_HOST` est défini, l’envoi SMTP est prioritaire. Le port par défaut est 465. |
| `RESEND_API_KEY`, `MAIL_FROM` | Envoi avec Resend si SMTP n’est pas configuré. `MAIL_FROM` sert aussi à l’expéditeur SMTP. |
| `TRUST_PROXY` | À définir à `1` uniquement si le proxy renseigne de façon fiable l’adresse du client. |
| `ADMIN_KEY` | Accès à l’ancienne gestion de commandes sous `#admin-historique`, si cette fonction est utilisée. |
| `N0C_APP` | Indicateur défini par le point d’entrée du paquet N0C. Ne nécessite pas de saisie manuelle dans le cas habituel. |

## Exemple sans identifiant

```dotenv
PUBLIC_URL=https://itsup-dz.com/3ardaLink/
COOKIE_SECURE=1
DB=/chemin/prive/vers/site.sqlite
MAIL_FROM=3ardaLink <adresse-verifiee@example.com>
```

Cet exemple n’est pas un fichier prêt à déployer. Les adresses, chemins et services d’envoi doivent correspondre à l’installation effective. Ajouter les secrets séparément dans le gestionnaire de secrets de l’hébergeur ou dans son fichier privé protégé. Ne jamais placer `3ardalink.env`, la base, des captures de QR de paiement ou les justificatifs dans l’archive publique du site.

## Reprise sur un autre compte

Pour aider le nouveau Codex, communiquer seulement les **noms** des variables et la manière de les configurer. Vérifier les valeurs directement dans l’hébergement avec le propriétaire, sans les copier dans la conversation. La configuration active en production n’a pas été observée lors de cette transmission.
