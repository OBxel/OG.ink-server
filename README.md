# OG.ink – API

API REST du site d'un salon de tatouage. Elle permet au tatoueur de gérer lui-même sa galerie : tatouages, dessins et flashs.

L'interface React se trouve dans le dépôt [OG.ink-client](https://github.com/OBxel/OG.ink-client).

Projet commencé en équipe pendant ma formation en 2020. Je l'ai ensuite fait évoluer seul en 2022 et 2023, puis sécurisé en 2026.

## Fonctionnalités

- Consultation publique de la galerie
- Ajout, modification et suppression d'images réservés à l'administrateur
- Envoi des images vers Cloudinary
- Inscription, connexion et déconnexion par session

## Technologies

Node.js 16, Express, MongoDB avec Mongoose, express-session, bcrypt, Multer, Cloudinary

## Routes

`:type` vaut `tattoos`, `draws` ou `flashs`.

| Méthode | Route | Accès |
|---|---|---|
| GET | `/api/:type` | Public |
| GET | `/api/:type/:id` | Public |
| POST | `/api/:type` | Admin |
| PATCH | `/api/:type/:id` | Admin |
| DELETE | `/api/:type/:id` | Admin |
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/signin` | Public |
| GET | `/api/auth/isLoggedIn` | Connecté |
| GET | `/api/auth/logout` | Public |

Une requête d'écriture renvoie `401` sans connexion et `403` sans le rôle `admin`.

## Installation

Prérequis : Node.js 16, une base MongoDB et un compte Cloudinary.

```bash
git clone https://github.com/OBxel/OG.ink-server.git
cd OG.ink-server
npm install
```

Créer un fichier `.env` à la racine :

```
PORT=5000
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/og-ink
SESSION_SECRET=une-longue-phrase-aleatoire
CLOUDINARY_NAME=votre-compte
CLOUDINARY_KEY=votre-cle
CLOUDINARY_SECRET=votre-secret
```

Ajouter les données d'exemple (arrêter le script avec Ctrl+C une fois les images créées), puis lancer l'API :

```bash
node bin/seeds.js
npm start
```

Pour obtenir un compte administrateur, créer un compte, passer son champ `role` à `admin` dans la collection `users`, puis se reconnecter.

## Limites connues

- Les dépendances doivent être mises à jour
- Les requêtes ont été vérifiées avec Postman, il n'y a pas encore de tests automatisés

## Équipe

- **Version initiale (2020) :** Olivier Brulé ([OBxel](https://github.com/OBxel)), notamment pour l'authentification, et les autres contributeurs visibles dans l'historique du dépôt.
- **Évolutions (2022-2023) :** Olivier Brulé, seul : sessions, connexion à la base, dépendances et configuration.
