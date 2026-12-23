# CLAIR

**Un problème ? On vous aide à y voir clair.**

CLAIR est un projet d'assistant grand public qui aide à comprendre les problèmes du quotidien, identifier les prochaines démarches utiles et trouver le bon interlocuteur.

**Signature :** Comprenez. Décidez. Avancez.

## État du projet

Le dépôt contient actuellement un prototype front-end responsive, avec une interface de conversation et une fonction serveur préparée pour l'IA ; l'activation réelle nécessite le déploiement du backend et une clé API secrète. Un parcours guidé de démonstration aide désormais les personnes qui ne savent pas comment formuler leur problème. Il couvre six domaines de démonstration : logement, travail, banque, assurance, administratif et consommation.

Le projet est en phase de cadrage et de construction. Une première base documentaire est désormais créée avec trois fiches de travail (logement, travail et consommation), toutes au statut « brouillon documenté ». Le site reste un prototype : aucune IA n'est encore connectée et il n'est pas prêt pour un lancement public.

## Documentation du projet

- [Cahier des charges produit](PRODUCT_SPEC.md) — objectifs, fonctionnalités et format des réponses.
- [Parcours utilisateurs](USER_FLOWS.md) — dialogue, clarification et gestion des urgences.
- [Sécurité, confidentialité et confiance](SAFETY_AND_TRUST.md) — règles de fiabilité, données personnelles et apprentissage contrôlé.
- [Feuille de route technique](TECHNICAL_ROADMAP.md) — étapes d'architecture et décisions encore ouvertes.
- [Plan de tests](TEST_PLAN.md) — scénarios et critères d'acceptation.
- [Catalogue des sources](SOURCES_CATALOG.md) — premières sources institutionnelles par domaine.
- [Modèle de connaissances et IA](KNOWLEDGE_MODEL.md) — fonctionnement de la recherche documentaire (RAG).
- [Premier branchement IA](AI_INTEGRATION.md) — architecture, activation et limites du premier assistant conversationnel.
- [Dialogue guidé](GUIDED_DIALOGUE.md) — aide à la formulation des problèmes difficiles à expliquer.
- [Base de connaissances](knowledge/README.md) — organisation et règles éditoriales des fiches pratiques.

### Premières fiches documentaires

- [Dépôt de garantie non restitué](knowledge/cards/logement/depot-de-garantie-non-restitue.md)
- [Salaire impayé ou versé en retard](knowledge/cards/travail/salaire-impaye-ou-en-retard.md)
- [Produit défectueux et garantie légale de conformité](knowledge/cards/consommation/produit-defectueux-garantie-conformite.md)

## Déploiement de l'assistant IA\n\nLe front-end statique seul sur GitHub Pages ne peut pas exécuter la fonction serveur. Le projet comprend une fonction Vercel `api/chat.js` utilisant l'API Responses d'OpenAI. Pour activer l'assistant :\n\n1. Importer ce dépôt dans Vercel.\n2. Ajouter `OPENAI_API_KEY` dans les variables d'environnement Vercel (ne jamais la mettre dans le code ou dans GitHub).\n3. Déployer le projet ; l'URL Vercel servira le site et `/api/chat`.\n4. Facultativement définir `OPENAI_MODEL` ; par défaut le backend utilise `gpt-6.3-astra`.\n\nL'utilisation de l'API OpenAI est facturée séparément de ChatGPT. Le prototype IA ne dispose pas encore du RAG ni d'une recherche de sources en direct : il sert d'abord à tester la qualité du dialogue et de la clarification.\n\n## Lancer le prototype actuel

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

Le prototype actuel fournit uniquement des pistes générales de démonstration. Il ne remplace pas un professionnel, une administration, un service d'urgence ou un conseil juridique personnalisé. Les informations devront être vérifiées et sourcées avant toute mise en production.
