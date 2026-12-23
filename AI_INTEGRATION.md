# CLAIR — Premier branchement IA

## Objectif de cette version

Tester une véritable conversation générée par un modèle : comprendre les récits flous, demander une précision à la fois, garder le fil de la discussion et produire une première orientation prudente.

## Architecture

- Interface statique : index.html, styles.css, app.js.
- Endpoint serveur : api/chat.js.
- Hébergement cible de cette version : Vercel, qui sert le site et exécute la fonction serveur.
- Modèle : valeur de OPENAI_MODEL, avec gpt-6.3-astra comme valeur par défaut.
- Authentification : OPENAI_API_KEY exclusivement dans les variables d'environnement serveur.
- API : OpenAI Responses, avec store: false.

## Activation

1. Importer le dépôt GitHub dans Vercel.
2. Ajouter la variable secrète OPENAI_API_KEY dans les paramètres du projet Vercel.
3. Déployer.
4. Ouvrir l'URL Vercel et tester une conversation.
5. Facultativement configurer OPENAI_MODEL.

Ne jamais mettre la clé dans app.js, dans index.html, dans un commit Git ou dans un message public.

## Limites fonctionnelles

Cette première intégration teste le dialogue, pas encore la fiabilité documentaire :
- aucune recherche RAG n'est encore connectée ;
- les fiches documentaires du dépôt ne sont pas encore injectées dans le contexte ;
- aucune recherche web officielle n'est activée ;
- les réponses juridiques doivent rester prudentes et ne pas inventer de délais ou références ;
- les conversations ne sont pas stockées volontairement par CLAIR dans une base de données, mais leur traitement par le fournisseur doit être décrit dans les informations de confidentialité du service.

## Avant toute ouverture publique

- ajouter une limitation de débit et une protection anti-abus ;
- fixer un budget et des alertes de consommation ;
- vérifier les paramètres de conservation et les conditions du fournisseur ;
- rédiger l'information RGPD et les mentions appropriées ;
- tester les scénarios sensibles, les injections de prompt et les réponses erronées ;
- connecter le RAG et les sources vérifiées ;
- faire relire les parcours à enjeux élevés.

## Coût

L'utilisation de l'API est facturée séparément de l'abonnement ChatGPT. Aucun appel n'est possible tant que la clé API n'est pas configurée.
