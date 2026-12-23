# CLAIR

**Un problème ? On vous aide à y voir clair.**

CLAIR est un projet d'assistant grand public qui aide à comprendre les problèmes du quotidien, identifier les prochaines démarches utiles et trouver le bon interlocuteur.

**Signature :** Comprenez. Décidez. Avancez.

## État du projet

Le dépôt contient actuellement un prototype front-end responsive, sans serveur ni IA connectée. Il couvre six domaines de démonstration : logement, travail, banque, assurance, administratif et consommation.

Le projet est en phase de cadrage et de construction. Il n'est pas encore prêt pour un lancement public.

## Documentation du projet

- [Cahier des charges produit](PRODUCT_SPEC.md) — objectifs, fonctionnalités et format des réponses.
- [Parcours utilisateurs](USER_FLOWS.md) — dialogue, clarification et gestion des urgences.
- [Sécurité, confidentialité et confiance](SAFETY_AND_TRUST.md) — règles de fiabilité, données personnelles et apprentissage contrôlé.
- [Feuille de route technique](TECHNICAL_ROADMAP.md) — étapes d'architecture et décisions encore ouvertes.
- [Plan de tests](TEST_PLAN.md) — scénarios et critères d'acceptation.
- [Catalogue des sources](SOURCES_CATALOG.md) — premières sources institutionnelles par domaine.
- [Modèle de connaissances et IA](KNOWLEDGE_MODEL.md) — fonctionnement de la recherche documentaire (RAG).

## Lancer le prototype actuel

Aucune installation n'est nécessaire : ouvrez simplement `index.html` dans un navigateur.

## Structure actuelle

- `index.html` — structure et contenu de la page.
- `styles.css` — identité visuelle et mise en page responsive.
- `app.js` — interactions du prototype et premières règles d'orientation.

## Principes de développement

- Pas d'achat de domaine ni d'hébergement avant la préparation du lancement.
- Pas de clé API ou de secret dans le code public.
- Pas d'apprentissage automatique à partir de conversations brutes.
- Les informations sensibles doivent être sourcées, datées et vérifiées.
- Les retours utilisateurs servent à détecter les erreurs, pas à établir seuls une vérité.
- Aucun lancement public avant les tests, les vérifications de sécurité et la préparation de la confidentialité.

## Avertissement

Le prototype actuel fournit uniquement des pistes générales de démonstration. Il ne remplace pas un professionnel, une administration, un service d'urgence ou un conseil juridique personnalisé. Les informations devront être vérifiées et sourcées avant toute mise en production.
