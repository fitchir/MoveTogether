# Audit du cahier des charges

Date de vérification : 13 décembre 2026.

## Fonctionnalités demandées

| Exigence | État | Éléments du projet |
|---|---|---|
| Inscription, connexion, déconnexion et restauration de session | Terminé | Firebase Authentication, `AuthContext` et persistance AsyncStorage |
| Création et modification du profil sportif | Terminé | Prénom, ville, niveau, objectif, sports, activité et disponibilités |
| Choix d’une salle et membres de la même salle | Terminé | Sélection, géolocalisation et requête Firestore filtrée sur `gym` |
| Envoi d’une demande d’entraînement | Terminé | Activité, date, horaires et message facultatif |
| Demandes reçues et envoyées, acceptation et refus | Terminé | Écran Demandes et mises à jour Firestore en temps réel |
| Relation et séance après acceptation | Terminé | Écriture atomique avec un batch Firestore |
| Messagerie en temps réel après acceptation | Terminé | `onSnapshot` et contrôle de la demande acceptée |
| Chargements, erreurs et listes vides | Terminé | États dédiés sur les principaux écrans |
| Sécurité des données | Terminé | Règles Firestore par propriétaire ou participant |

## Technologies imposées

| Technologie | État |
|---|---|
| React Native, Expo et TypeScript | Conforme |
| Expo Router | Conforme |
| Firebase Authentication | Conforme |
| Cloud Firestore | Conforme |
| Firebase Security Rules | Conforme |

Supabase est utilisé uniquement pour les photos de profil. Les comptes, profils, demandes, relations, séances et messages restent gérés avec Firebase conformément au sujet.

## Livrables

| Livrable | État |
|---|---|
| Dépôt Git accessible | Prêt |
| README | Prêt |
| `.env.example` | Prêt |
| `firestore.rules` | Prêt |
| `firestore.indexes.json` | Prêt |
| Modèle de données | Prêt |
| Résultats des tests | Prêt |
| Suivi et limites connues | Prêt |
| Captures d’écran | À ajouter avec les comptes de démonstration |

## Vérifications techniques

- `npm run typecheck` : réussi ;
- `npx expo-doctor` : 21 contrôles sur 21 réussis ;
- recherche de mot de passe ou clé privée dans les fichiers : aucune clé privée détectée ;
- `.env` et `node_modules` ignorés par Git.

## Dernières actions avant le dépôt

1. Réaliser le scénario complet avec les comptes A et B.
2. Tester le refus d’accès avec le compte C.
3. Enregistrer les captures indiquées dans `docs/captures/README.md`.
4. Tester une installation propre à partir du dépôt et de `.env.example`.
5. Générer l’archive finale sans `.env`, `node_modules` ni `.expo`.
