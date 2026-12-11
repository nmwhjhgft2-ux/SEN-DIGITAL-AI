# SEN DIGITAL AI

Une première version web progressive (PWA) de SEN DIGITAL AI : une expérience en français pour découvrir des commerces et services locaux et échanger avec SENIA, l'assistante de démonstration.

## Fonctionnalités

- Interface responsive, pensée pour ordinateur et mobile.
- Annuaire de démonstration avec recherche et filtres par catégorie.
- Assistant conversationnel local avec réponses guidées et raccourcis vers les fiches.
- Installation possible comme application et cache des ressources principales pour une visite hors ligne.
- Aucun compte, clé API ou installation de dépendance nécessaire.

## Démarrer

Ouvrir `index.html` dans un navigateur pour découvrir l'interface. Pour tester l'installation PWA et le mode hors ligne, publier le dépôt avec GitHub Pages ou lancer un serveur local qui sert les fichiers à la racine du site. Le service worker nécessite HTTPS ou `localhost`.

## Limites de cette démo

SENIA utilise des règles locales et ne se connecte pas à un modèle d'IA. Les commerces, évaluations et disponibilités de l'annuaire sont des exemples fictifs, pas des offres vérifiées. Les demandes de contact et d'inscription ne sont pas envoyées à un prestataire. Avant une mise en production, connecter un backend sécurisé, une source de données validée et un fournisseur IA sans exposer de clé secrète dans le navigateur.
