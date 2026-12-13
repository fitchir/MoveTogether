# Modèle de données

## Vue générale

```mermaid
erDiagram
  USERS ||--o{ REQUESTS : envoie
  USERS ||--o{ REQUESTS : recoit
  REQUESTS ||--o| SESSIONS : cree
  REQUESTS ||--o| RELATIONSHIPS : etablit
  RELATIONSHIPS ||--o{ SESSIONS : regroupe
  USERS ||--o{ MESSAGES : ecrit
  REQUESTS ||--o{ MESSAGES : autorise
```

## `users/{uid}`

| Champ | Type | Rôle |
|---|---|---|
| `firstname` | string | Nom affiché |
| `email` | string | Adresse du compte |
| `city` | string | Ville de l’utilisateur |
| `activity` | string | Activité préférée |
| `sports` | string[] | Sports pratiqués |
| `level` | string | Niveau sportif |
| `goal` | string | Objectif |
| `availability` | string | Disponibilités |
| `gym` | string | Salle choisie |
| `createdAt` | timestamp | Date de création |
| `updatedAt` | timestamp | Dernière modification |

L’identifiant du document est l’UID Firebase Authentication.

## `requests/{requestId}`

Une demande contient les identifiants et noms de l’expéditeur et du destinataire, l’activité, la date, les heures, un message facultatif et le statut `pending`, `accepted` ou `rejected`.

## `relationships/{relationshipId}`

L’identifiant est construit à partir des deux UID triés. Le document contient `participantIds`, `latestRequestId`, `createdAt` et `updatedAt`.

## `sessions/{requestId}`

L’identifiant est celui de la demande acceptée. La séance conserve les participants, la relation, l’activité, la date, le créneau, le message et le statut `planned`.

## `messages/{messageId}`

Chaque message contient `conversationId`, `requestId`, `senderId`, `receiverId`, `participantIds`, `text` et `createdAt`.

La lecture est en temps réel avec `onSnapshot`. Les règles vérifient que l’utilisateur connecté appartient à `participantIds`.
