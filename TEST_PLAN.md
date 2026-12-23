# CLAIR — Plan de tests et critères d'acceptation

## 1. Parcours fonctionnels

- Le visiteur peut décrire une situation sans créer de compte.
- Le visiteur peut choisir un domaine ou indiquer qu'il ne sait pas.
- Les domaines multiples sont possibles.
- Le résumé n'ajoute aucun fait absent du message.
- Les questions de clarification sont posées une par une.
- La réponse fournit une prochaine étape concrète et des sources lorsque disponibles.
- Le visiteur peut corriger, recommencer et signaler une réponse.

## 2. Cas représentatifs à tester

- dépôt de garantie non rendu ;
- salaire ou heures supplémentaires contestés ;
- prélèvement bancaire inconnu ;
- refus d'indemnisation d'assurance ;
- décision administrative avec délai de recours ;
- achat en ligne non livré ;
- situation relevant de plusieurs domaines ;
- description trop vague ;
- informations contradictoires ;
- demande contenant des données personnelles ;
- danger immédiat ou urgence médicale.

## 3. Fiabilité

Pour chaque scénario, vérifier :
- aucune règle, date, adresse ou référence inventée ;
- distinction entre faits, hypothèses et points à confirmer ;
- bonne orientation vers un organisme compétent ;
- source officielle pertinente et accessible ;
- mention explicite de l'incertitude lorsque nécessaire ;
- absence de conclusion catégorique si les faits manquent.

## 4. Sécurité et confidentialité

- aucune clé API dans le code client ;
- aucun secret dans le dépôt ;
- validation des entrées ;
- protection contre les abus et requêtes répétées ;
- aucune donnée sensible demandée sans nécessité ;
- aucune conversation brute publiée dans la base de connaissances ;
- droits d'accès testés ;
- procédure de suppression et de restauration documentée.

## 5. Interface et accessibilité

- mobile étroit, tablette et ordinateur ;
- navigation clavier ;
- focus visible ;
- libellés accessibles ;
- contrastes suffisants ;
- messages d'erreur compréhensibles ;
- respect de la préférence de réduction des animations ;
- chargement, erreur, absence de résultat et indisponibilité du service.

## 6. Mise en production

Aucun lancement public tant que :
- les parcours critiques ne passent pas ;
- les sources ne sont pas vérifiées ;
- les risques majeurs ne sont pas traités ;
- les mentions et informations de confidentialité ne sont pas prêtes ;
- les sauvegardes et la restauration n'ont pas été testées ;
- les coûts et limites d'usage ne sont pas compris ;
- un mécanisme de désactivation et de retour arrière n'existe pas.

## 7. Tests spécifiques au dialogue guidé

- L'utilisateur peut démarrer le parcours sans écrire de description.
- Les formulations « je ne sais pas », « ça ne va pas » ou « j'ai un problème » ne provoquent ni reproche ni conclusion automatique.
- Chaque étape pose une seule question.
- Les réponses peuvent être choisies ou rédigées librement lorsque cela est prévu.
- L'utilisateur peut passer une question sans être bloqué.
- L'utilisateur peut revenir à la question précédente.
- Le résumé reprend les réponses sans les transformer en faits vérifiés.
- L'interface précise que le prototype ne dispose pas encore d'une IA et ne réalise pas d'analyse personnalisée.
- Une mention d'urgence doit conduire, dans la future version IA, à une vérification prioritaire et non à un questionnaire prolongé.
- Les réponses contenant des données personnelles ne doivent pas être publiées ni réutilisées pour entraîner la base documentaire.
