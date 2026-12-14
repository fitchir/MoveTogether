# GymMate

GymMate est une application mobile de mise en relation entre les membres d’une même salle de sport. Un utilisateur peut créer son profil, découvrir des partenaires, proposer une séance et discuter avec eux après l’acceptation d’une demande.

Le dépôt GitHub conserve le nom historique **MoveTogether**, mais le nom de l’application et du projet pédagogique est **GymMate**.

## Fonctionnalités

- inscription, connexion, déconnexion et restauration de session avec Firebase Authentication ;
- création et modification d’un profil sportif ;
- ville, niveau, objectif, sports pratiqués et disponibilités ;
- photo de profil enregistrée dans Supabase Storage ;
- choix d’une salle par recherche ou géolocalisation ;
- affichage uniquement des membres de la même salle ;
- demandes d’entraînement reçues et envoyées ;
- acceptation ou refus d’une proposition ;
- création atomique d’une relation et d’une séance après acceptation ;
- liste des séances à venir et passées ;
- rappels locaux de séance ;
- messagerie Firestore en temps réel après acceptation ;
- gestion des chargements, erreurs et listes vides ;
- protection des données par les règles Firestore.

## Technologies et versions principales

| Technologie | Version |
|---|---:|
| Expo | 57.0.34 |
| React Native | 0.86.3 |
| React | 19.2.3 |
| TypeScript | 6.0.3 |
| Expo Router | 57.0.32 |
| Firebase JS SDK | 12.x |
| Supabase JS | 2.119.x |

Les versions exactes sont enregistrées dans `package.json` et `package-lock.json`.

## Prérequis

- Node.js et npm ;
- Expo Go compatible avec le SDK 57 ou un development build ;
- un projet Firebase avec Authentication et Firestore ;
- un projet Supabase avec un bucket public `avatars` ;
- deux comptes de test, et un troisième pour la démonstration de sécurité.

## Installation

```bash
git clone https://github.com/fitchir/MoveTogether.git
cd MoveTogether
npm install
```

Créer ensuite un fichier `.env` à partir de `.env.example` :

```env
EXPO_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=votre-cle-publique-anon-ou-publishable
```

Ne jamais commiter le fichier `.env`.

## Configuration Firebase

1. Activer la méthode **E-mail/Mot de passe** dans Firebase Authentication.
2. Créer la base Cloud Firestore.
3. Copier le contenu de `firestore.rules` dans l’onglet **Règles**, puis publier.
4. Déployer `firestore.indexes.json` si Firebase demande un index.
5. Vérifier la configuration Firebase Web dans `src/services/firebase.ts`.

Les collections utilisées sont `users`, `requests`, `relationships`, `sessions` et `messages`.

## Configuration Supabase

1. Créer un bucket `avatars`.
2. Autoriser la lecture publique des avatars.
3. Ajouter une politique d’insertion adaptée au fonctionnement de l’application.
4. Renseigner l’URL et la clé publique dans `.env`.

La clé `service_role` ne doit jamais être utilisée dans l’application mobile.

## Lancement

Sur le réseau local :

```bash
npx expo start --clear
```

Avec un tunnel lorsque le téléphone ne rejoint pas le serveur local :

```bash
npx expo start --clear --tunnel
```

Pour ouvrir la version Web, appuyer sur `w` dans le terminal Expo.

## Vérifications techniques

```bash
npm run typecheck
npx expo-doctor
```

Résultat attendu : aucune erreur TypeScript et `21/21 checks passed`.

## Démonstration conseillée

1. Connecter le compte A et compléter son profil.
2. Connecter le compte B dans la même salle.
3. Avec A, découvrir B et envoyer une demande.
4. Avec B, accepter la demande.
5. Vérifier la relation et la séance créées.
6. Envoyer des messages entre A et B.
7. Connecter le compte C, sans demande acceptée.
8. Tenter d’ouvrir directement la conversation de A : l’accès doit être refusé.

## Documentation du projet

- [Modèle de données](docs/modele-donnees.md)
- [Résultats des tests](docs/tests.md)
- [Suivi du projet](docs/suivi.md)
- [Limites connues](docs/limites-connues.md)
- [Audit du cahier des charges](docs/audit-cahier-des-charges.md)
- [Guide de démonstration](docs/demonstration.md)
- [Captures à fournir](docs/captures/README.md)

## Sécurité

- un utilisateur modifie uniquement son profil ;
- seuls les participants lisent leurs demandes, relations, séances et messages ;
- seul le destinataire accepte ou refuse une demande ;
- la relation et la séance sont créées dans le même batch que l’acceptation ;
- un message nécessite une demande acceptée entre les deux participants ;
- les messages ne peuvent pas être modifiés ou supprimés.

## Auteur

Projet réalisé par **Fatma Itchir** dans le cadre du projet fil rouge React Native, Expo et Firebase.
