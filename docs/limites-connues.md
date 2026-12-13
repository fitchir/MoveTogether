# Limites connues

- Le catalogue de salles est actuellement défini dans le code et n’est pas administrable depuis Firestore.
- Les rappels sont des notifications locales stockées sur l’appareil ; ils ne sont pas synchronisés entre plusieurs téléphones.
- Expo Go limite certaines fonctions de notifications. Un development build est préférable pour une utilisation de production.
- La photo de profil utilise Supabase Storage alors que les autres données utilisent Firebase.
- Les messages envoyés ne sont ni modifiables ni supprimables, volontairement pour simplifier la sécurité.
- Les séances acceptées avant la création de la collection `sessions` doivent être recréées ou migrées pour apparaître dans le nouvel écran.
- L’application a principalement été testée sur Android et Web ; un test iOS complet reste à effectuer.
- Les tests actuels sont majoritairement manuels. Des tests automatisés avec l’émulateur Firebase amélioreraient la couverture.
