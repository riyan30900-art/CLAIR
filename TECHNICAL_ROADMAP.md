# CLAIR — Feuille de route technique

## Principe

Construire par étapes, sans achat prématuré de domaine ou d'hébergement. Le dépôt GitHub reste la source de vérité du code. Les services payants ne seront choisis qu'après validation du besoin, des coûts et des conditions.

## Étape 0 — Cadrage (en cours)

- cahier des charges produit ;
- parcours utilisateurs ;
- exigences de sécurité et de confidentialité ;
- plan de tests et critères d'acceptation.

## Étape 1 — Prototype front-end fiable

- conserver une interface légère et responsive ;
- séparer les contenus, règles de dialogue et composants d'interface ;
- améliorer la gestion des erreurs et des états vides ;
- ajouter des tests automatisés aux règles de base ;
- vérifier l'accessibilité clavier et les petits écrans.

## Étape 2 — Base de connaissances vérifiée

Modèle de connaissance envisagé :
- domaine et sujet ;
- question ou situation concernée ;
- réponse validée ;
- conditions et exceptions ;
- source officielle ;
- date de vérification et date de prochaine revue ;
- statut : brouillon, en revue, publié, retiré ;
- version et historique des changements.

Aucune réponse juridique ou administrative sensible ne doit être publiée sans validation et source traçable.

## Étape 3 — Backend et données

Évaluer une base PostgreSQL managée (Supabase envisagé) et un backend avec fonctions serveur.
- définir les tables et droits d'accès avant de stocker des données ;
- activer RLS sur toutes les tables exposées ;
- garder les clés privilégiées uniquement côté serveur ;
- prévoir limitation de débit, validation, journalisation et sauvegardes ;
- ne collecter aucun historique nominatif par défaut.

Aucun projet cloud ne sera créé et aucune dépense engagée sans validation du propriétaire du projet.

## Étape 4 — IA

- appels au modèle exclusivement depuis le serveur ;
- clé API stockée dans les secrets de l'environnement ;
- instructions strictes sur les sources, les incertitudes et les urgences ;
- récupération de connaissances vérifiées (RAG) plutôt que réentraînement automatique ;
- tests de non-régression sur un jeu de situations représentatives ;
- limites de coût, quotas et arrêt d'urgence.

## Étape 5 — Pré-lancement

- tests fonctionnels, sécurité, accessibilité et performance ;
- revue des contenus et sources ;
- revue juridique/RGPD ;
- politique de conservation et procédure d'incident ;
- choix du fournisseur, du domaine et de l'hébergement ;
- surveillance et plan de retour arrière.

## Décisions non prises

- fournisseur d'hébergement et région ;
- fournisseur et modèle IA ;
- création de comptes utilisateurs ;
- dépôt de documents ;
- conservation de conversations ;
- modèle économique.

Ces choix restent ouverts tant que les exigences, coûts et risques n'ont pas été évalués.
