# CLAIR

**Un problème ? On vous aide à y voir clair.**

CLAIR est un projet d'assistant grand public qui aide à comprendre les problèmes du quotidien, identifier les prochaines démarches utiles et trouver le bon interlocuteur.

**Signature :** Comprenez. Décidez. Avancez.

## État du projet

Le dépôt contient un prototype front-end responsive et un assistant d'orientation guidé qui fonctionne localement dans le navigateur, sans clé API et sans appel à un service d'IA payant. Il accompagne les personnes qui ont du mal à formuler leur problème et propose un premier aiguillage dans six domaines : logement, travail, banque, assurance, administratif et consommation.

Le moteur actuel repose sur des règles et des mots-clés : ce n'est pas une IA conversationnelle et il ne comprend pas encore librement toutes les formulations. Il pose quelques questions ciblées puis affiche des pistes générales et des liens institutionnels. Les messages ne sont pas envoyés à un serveur par le moteur de dialogue et ne sont pas conservés après fermeture ou rechargement de la page.

Le projet reste un prototype. Les fiches documentaires du dépôt sont en cours de constitution et doivent être vérifiées avant d'être utilisées comme réponses de fond.

## Documentation du projet

- [Cahier des charges produit](PRODUCT_SPEC.md) — objectifs, fonctionnalités et format des réponses.
- [Parcours utilisateurs](USER_FLOWS.md) — dialogue, clarification et gestion des urgences.
- [Sécurité, confidentialité et confiance](SAFETY_AND_TRUST.md) — règles de fiabilité, données personnelles et apprentissage contrôlé.
- [Feuille de route technique](TECHNICAL_ROADMAP.md) — étapes d'architecture et décisions encore ouvertes.
- [Plan de tests](TEST_PLAN.md) — scénarios et critères d'acceptation.
- [Catalogue des sources](SOURCES_CATALOG.md) — premières sources institutionnelles par domaine.
- [Modèle de connaissances et IA](KNOWLEDGE_MODEL.md) — fonctionnement de la recherche documentaire (RAG).
- [Ancienne piste d'intégration IA](AI_INTEGRATION.md) — documentation historique, non utilisée par la version actuelle.
- [Dialogue guidé](GUIDED_DIALOGUE.md) — aide à la formulation des problèmes difficiles à expliquer.
- [Base de connaissances](knowledge/README.md) — organisation et règles éditoriales des fiches pratiques.

### Premières fiches documentaires

- [Dépôt de garantie non restitué](knowledge/cards/logement/depot-de-garantie-non-restitue.md)
- [Salaire impayé ou versé en retard](knowledge/cards/travail/salaire-impaye-ou-en-retard.md)
- [Produit défectueux et garantie légale de conformité](knowledge/cards/consommation/produit-defectueux-garantie-conformite.md)\n- [Paiement par carte non autorisé](knowledge/cards/banque/fraude-carte-bancaire-operation-non-autorisee.md)\n- [Désaccord avec une assurance habitation](knowledge/cards/assurance/desaccord-refus-indemnisation-assurance-habitation.md)\n- [Contester une décision administrative](knowledge/cards/administratif/contester-decision-administrative.md)

## Fonctionnement actuel — sans frais d'API

Le site utilise un assistant guidé exécuté dans le navigateur. Aucune clé API OpenAI n'est nécessaire. L'ancien endpoint serveur a été retiré afin d'éviter les appels payants et les erreurs de quota.

Le déploiement statique peut rester sur Vercel Hobby, qui dispose d'une offre gratuite pour les projets personnels, dans les limites prévues par Vercel ([documentation officielle](https://vercel.com/docs/plans/hobby)). Aucun achat n'est demandé pour cette étape.

## Lancer le prototype actuel

Aucune installation n'est nécessaire : ouvrez simplement `index.html` dans un navigateur.

## Structure actuelle

- `index.html` — structure et contenu de la page.
- `styles.css` — identité visuelle et mise en page responsive.
- `app.js` — interface de conversation et dialogue guidé.\n- `api/chat.js` — fonction serveur sécurisée pour l'API OpenAI.

## Principes de développement

- Pas d'achat de domaine ni d'hébergement avant la préparation du lancement.
- Pas de clé API ou de secret dans le code public.
- Pas d'apprentissage automatique à partir de conversations brutes.
- Les informations sensibles doivent être sourcées, datées et vérifiées.
- Les retours utilisateurs servent à détecter les erreurs, pas à établir seuls une vérité.
- Aucun lancement public avant les tests, les vérifications de sécurité et la préparation de la confidentialité.

## Avertissement

Le prototype actuel fournit uniquement des pistes générales d'orientation. Il ne remplace pas un professionnel, une administration, un service d'urgence ou un conseil juridique personnalisé. Les informations devront être vérifiées et sourcées avant toute mise en production.
