# Résultats des tests

Date de mise à jour : 13 décembre 2026.

| Test | Résultat | Preuve attendue |
|---|---|---|
| Inscription d’un compte | Réussi | Accès au profil après inscription |
| Connexion et déconnexion | Réussi | Navigation login/application |
| Restauration de session | Réussi | Session conservée après redémarrage |
| Modification du profil | Réussi | Ville et sports conservés après actualisation |
| Photo de profil | Réussi | Avatar chargé depuis Supabase |
| Choix d’une salle | Réussi | Salle conservée dans le profil |
| Filtrage par même salle | Réussi | Compte d’une autre salle absent |
| Envoi d’une demande | Réussi | Demande visible chez les deux comptes |
| Acceptation/refus | Réussi | Statut mis à jour en temps réel |
| Création relation + séance | Réussi | Collections Firestore créées par batch |
| Liste et détail des séances | Réussi | Lecture depuis `sessions` |
| Rappel local | Réussi sur Android | Notification programmée avant la séance |
| Messagerie temps réel | Réussi | Messages visibles chez A et B |
| Compte extérieur | Réussi | Écran « Conversation inaccessible » |
| Vérification TypeScript | Réussi | `npx tsc --noEmit` sans erreur |
| Expo Doctor | Réussi | `21/21 checks passed` |

## Scénario de démonstration

- A et B sont inscrits dans la même salle.
- A découvre B et lui envoie une demande.
- B accepte la demande.
- Firestore crée la relation et la séance.
- A et B échangent des messages.
- C tente d’ouvrir directement `/chat/{uidA}`.
- L’application refuse l’accès et aucun message n’est chargé.

## Tests restant à effectuer avant le rendu

- refaire le scénario complet sans interruption devant l’enseignante ;
- vérifier le lancement depuis une installation propre avec `.env.example` ;
- vérifier l’affichage sur un second format de téléphone ;
- confirmer que toutes les captures sont lisibles et anonymisées.
