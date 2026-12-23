# CLAIR — Plan de tests et critères d'acceptation

## 1. Tests automatisés

Les tests navigateur sont exécutés avec Playwright par GitHub Actions à chaque mise à jour de `main`.

Commande locale :
```bash
npm install
npx playwright install chromium
npm test
```

Scénarios automatisés :
- promesse du prototype, limites affichées et formulaire libre ;
- création d'une situation sans titre obligatoire ;
- ouverture d'une situation et suivi d'une étape ;
- conservation temporaire par défaut ;
- persistance après consentement explicite ;
- affichage du texte utilisateur sans exécution de HTML ;
- suppression après confirmation ;
- export d'une situation en texte UTF-8 ;
- désactivation du stockage et suppression de la copie locale ;
- regroupement des prochaines étapes de toutes les situations ;
- ouverture du bon espace depuis une étape globale ;
- fermeture de la fenêtre avec Échap ;
- création sur petit écran et absence de débordement à 320 px ;
- aide à la formulation pour les personnes qui ne savent pas comment expliquer leur situation.

Les tests sont prévus sur Chromium desktop et sur un profil mobile émulé. Un test vert ne remplace pas un essai sur de vrais appareils et navigateurs.

## 2. Parcours utilisateurs à tester manuellement

- une personne âgée qui utilise principalement le clavier ;
- une personne qui utilise un téléphone de petit format ;
- une personne qui ne sait pas dans quelle catégorie classer son problème ;
- une personne qui écrit un récit long, désordonné ou avec des fautes ;
- une personne qui veut conserver ses situations sur un appareil partagé ;
- une personne qui veut supprimer ou exporter ses informations ;
- une personne qui utilise un lecteur d'écran ou le zoom du navigateur ;
- une personne qui ne souhaite pas créer de compte ni conserver ses informations.

## 3. Scénarios de situations réelles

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

## 4. Fiabilité des futures réponses

Pour chaque scénario, vérifier :
- aucune règle, date, adresse ou référence inventée ;
- distinction entre faits, hypothèses et points à confirmer ;
- bonne orientation vers un organisme compétent ;
- source officielle pertinente, accessible et datée ;
- mention explicite de l'incertitude lorsque nécessaire ;
- absence de conclusion catégorique si les faits manquent ;
- vérification des échéances et des conséquences avant toute action.

## 5. Sécurité et confidentialité

- aucune clé API ni secret dans le code client ou le dépôt ;
- validation des entrées ;
- protection contre les injections HTML et scripts ;
- aucune donnée sensible demandée sans nécessité ;
- aucune conversation brute publiée dans la base de connaissances ;
- stockage local uniquement après consentement ;
- suppression effective de la copie locale ;
- aucune action externe sans récapitulatif et validation explicite ;
- aucun envoi à un service externe sans information et consentement appropriés.

## 6. Interface et accessibilité

- mobile étroit, tablette et ordinateur ;
- navigation clavier et focus visible ;
- libellés accessibles et titres structurés ;
- contrastes suffisants ;
- taille des textes et cibles tactiles adaptée ;
- messages d'erreur compréhensibles ;
- respect de la préférence de réduction des animations ;
- fonctionnement sans souris ;
- test avec VoiceOver et NVDA à réaliser avant lancement.

## 7. Mise en production

Aucun lancement public à grande échelle tant que :
- les parcours critiques ne passent pas ;
- les sources ne sont pas vérifiées ;
- les risques majeurs ne sont pas traités ;
- les mentions et informations de confidentialité ne sont pas prêtes ;
- les sauvegardes et la restauration n'ont pas été testées si un stockage serveur est introduit ;
- les coûts et limites d'usage sont compris ;
- un mécanisme de désactivation et de retour arrière existe ;
- les conditions d'utilisation, responsabilités et éventuels partenariats sont clarifiés.

## 8. Limites actuelles

Le prototype actuel :
- n'utilise pas d'IA conversationnelle ;
- ne recherche pas automatiquement sur Internet ;
- ne réalise aucune démarche externe ;
- ne synchronise pas les situations entre appareils ;
- crée deux étapes génériques, modifiables par l'utilisateur ;
- ne propose pas encore de recommandation personnalisée.

Il ne doit pas être présenté comme un assistant capable de résoudre seul une situation. Les fonctions futures seront livrées seulement après tests et validation.
