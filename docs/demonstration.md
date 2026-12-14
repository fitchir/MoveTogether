# Guide de démonstration

Prévoir trois comptes : **A**, **B** et **C**.

## Préparation

- A et B utilisent la même salle.
- C utilise une autre salle ou ne possède aucune relation avec A et B.
- Les trois profils possèdent des noms reconnaissables et aucune donnée personnelle sensible.

## Déroulement conseillé

1. Se connecter avec A et montrer son profil sportif.
2. Ouvrir Membres et afficher B, présent dans la même salle.
3. Ouvrir le profil de B et proposer une séance.
4. Se connecter avec B et ouvrir les demandes reçues.
5. Accepter la demande de A.
6. Montrer la séance créée dans Mes séances.
7. Programmer un rappel local, si le téléphone de démonstration le permet.
8. Ouvrir Messages et envoyer un message de B à A.
9. Se reconnecter avec A et montrer l’arrivée du message en temps réel.
10. Se connecter avec C et tenter d’ouvrir directement la conversation : l’accès doit être refusé.

## Points à expliquer à l’oral

- Firebase Authentication identifie l’utilisateur avec son UID.
- Les profils sont enregistrés dans `users/{uid}`.
- Les membres sont recherchés avec une requête sur la même salle.
- L’acceptation utilise un batch pour mettre à jour la demande et créer la relation et la séance ensemble.
- La messagerie utilise `onSnapshot` pour recevoir les changements en temps réel.
- Les règles Firestore vérifient les participants et l’existence d’une demande acceptée.
- Le compte C démontre que masquer un bouton ne suffit pas : la protection est aussi appliquée côté Firestore.

## Durée conseillée

La démonstration complète peut être présentée en 6 à 8 minutes.
