# Suivi du projet

## Fonctionnalités terminées

- comptes Firebase et restauration de session ;
- profil sportif complet ;
- photo de profil ;
- géolocalisation et choix de salle ;
- découverte des membres de la même salle ;
- demandes reçues et envoyées ;
- acceptation et refus ;
- création des relations et séances ;
- séances à venir et passées ;
- rappels locaux ;
- messagerie en temps réel ;
- règles Firestore et test avec un compte extérieur.

## Difficultés rencontrées

- alignement des versions Expo et Expo Go ;
- connexion par tunnel lorsque le réseau local ne fonctionnait pas ;
- persistance de la connexion Firebase sur React Native ;
- permissions Firestore pour les requêtes sur tableaux ;
- stockage et compression des photos de profil ;
- navigation depuis une notification ;
- migration du dépôt Git initialement créé dans le dossier utilisateur.

## Solutions appliquées

- contrôle régulier avec TypeScript et Expo Doctor ;
- persistance Firebase avec AsyncStorage ;
- requêtes `array-contains` associées aux règles participants ;
- batch Firestore pour accepter une demande et créer relation/séance ;
- règles empêchant un troisième compte de lire une conversation ;
- fichiers `.env` ignorés par Git et `.env.example` versionné.

## Prochaines tâches

- ajouter les captures indiquées dans `docs/captures/README.md` ;
- effectuer le scénario complet de démonstration ;
- relire le README depuis un poste vierge ;
- créer la version finale ZIP sans `node_modules` ni `.env`.
