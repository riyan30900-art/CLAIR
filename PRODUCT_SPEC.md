# CLAIR — Cahier des charges produit

**Signature :** Comprenez. Décidez. Avancez.  
**Promesse :** aider le grand public à comprendre un problème du quotidien, identifier les prochaines démarches utiles et trouver le bon interlocuteur.

## 1. Public et principes

CLAIR s'adresse à toute personne qui rencontre une difficulté pratique, administrative, professionnelle, liée au logement, à la banque, à l'assurance ou à la consommation. Le service doit rester compréhensible sans connaissance juridique ou administrative préalable.

Principes non négociables :
- langage simple, calme, respectueux et sans jugement ;
- ne jamais faire peser sur l'utilisateur la responsabilité de savoir nommer ou catégoriser son problème ;
- réponses concrètes, structurées et adaptées au contexte ;
- transparence sur les limites et le degré de certitude ;
- priorité à la sécurité des personnes et au respect des délais ;
- aucune promesse de résultat et aucune substitution à un professionnel compétent ;
- collecte minimale de données personnelles.

## 2. Principes d'expérience utilisateur

- L'accueil commence par une seule invitation : raconter la situation. Le titre est facultatif ; le choix d'un domaine ou d'une priorité ne doit jamais bloquer le récit.
- Les mots visibles dans l'interface parlent de « situation » et de « prochaines étapes ». Le terme technique « dossier » reste secondaire et ne doit pas être une notion que l'utilisateur doit comprendre.
- Une situation suivie est un espace de continuité : récit, résumé confirmé, éléments utiles, étapes choisies, documents, échanges et historique. Elle ne doit pas être une simple carte avec une liste artificielle de tâches.
- Aucune étape ne doit être présentée comme une recommandation personnalisée tant que CLAIR n'a pas réellement analysé la situation. Les étapes génériques doivent être clairement identifiées comme des repères modifiables.
- Le parcours doit être progressif : une question utile à la fois, possibilité de passer, corriger ou dire « je ne sais pas ».
- Le produit doit fonctionner sans compte au départ, avec stockage local facultatif et explication compréhensible de ses conséquences.

## 3. Parcours principal

1. **Commencer où en est la personne** : elle peut décrire clairement le problème, raconter un événement dans le désordre, exprimer une inquiétude ou dire qu'elle ne sait pas comment expliquer.
2. **Aider à raconter** : si le problème est flou, CLAIR propose des amorces simples (« Que s'est-il passé ? », « Qu'est-ce qui vous inquiète ? », « Quel est le dernier événement ? ») au lieu d'exiger une description précise.
3. **Comprendre sans présumer** : CLAIR reformule les faits, sépare les faits des suppositions et identifie les informations manquantes.
4. **Préciser progressivement** : l'assistant pose une question à la fois, concrète et facile à comprendre, uniquement si la réponse change réellement l'orientation. « Je ne sais pas » doit rester une réponse acceptable.
5. **Orienter** : il présente les démarches possibles, les interlocuteurs et les pièces utiles.
6. **Agir** : il propose une liste d'étapes concrètes et, lorsque pertinent, un modèle de courrier à relire.
7. **Vérifier** : il invite l'utilisateur à confirmer ou corriger le résumé et à consulter les sources citées.

## 4. Domaines initiaux

- Logement : bail, dépôt de garantie, loyer, charges, réparations, voisinage, expulsion.
- Travail : contrat, rémunération, temps de travail, congés, santé et sécurité, rupture.
- Banque : compte, moyens de paiement, frais, prélèvements, crédit, réclamation.
- Assurance : déclaration, garantie, expertise, indemnisation, résiliation, réclamation.
- Administratif : démarches, décisions, courriers, prestations, impôts, titres et recours.
- Consommation : achat, livraison, garantie, abonnement, remboursement, litige.

Les catégories sont un point de départ, pas une limite : une situation peut relever de plusieurs domaines.

## 5. Fonctionnalités attendues

### Version publique initiale
- accueil expliquant clairement le service et ses limites ;
- champ de description libre qui accepte aussi les formulations vagues ou hésitantes ;
- possibilité explicite de dire « Je ne sais pas comment expliquer » ou « Je ne sais pas » ;
- amorces de conversation simples pour aider à raconter les faits sans jargon ni formulaire imposé ;
- conversation guidée avec questions courtes, concrètes et posées une par une ;
- possibilité de répondre partiellement, de passer une question ou de revenir sur un élément ;
- résumé progressif de la situation que l'utilisateur peut corriger ;
- plan d'action hiérarchisé : maintenant, ensuite, si le problème persiste ;
- interlocuteurs adaptés avec coordonnées et liens officiels vérifiés ;
- sources et date de dernière vérification visibles ;
- bouton de retour utile / pas utile avec commentaire facultatif ;
- accès facile aux informations d'urgence et à l'aide humaine ;
- affichage responsive, accessible au clavier et lisible sur mobile.

### Évolutions après validation
- modèles de courriers personnalisables ;
- espace personnel facultatif pour retrouver ses démarches ;
- dépôt de documents uniquement après analyse des risques et mise en place d'une conservation courte et sécurisée ;
- alertes de délais uniquement si les données nécessaires sont fiables et que l'utilisateur active explicitement cette fonction ;
- langues supplémentaires et accessibilité renforcée.

## 6. Format standard d'une réponse

1. **Ce que je comprends** — résumé neutre des faits.
2. **Ce qui compte dans votre situation** — points à vérifier et éventuels délais.
3. **Ce que vous pouvez faire maintenant** — étapes concrètes et ordonnées.
4. **Qui peut vous aider** — organisme ou professionnel pertinent.
5. **Sources** — liens directs, organisme émetteur, date de consultation ou de vérification.
6. **Limites / incertitudes** — ce qui reste à confirmer.

Ne pas afficher toutes les rubriques si elles ne sont pas pertinentes. Éviter les longs blocs de texte.

## 7. Exigences de qualité

- L'assistant distingue les faits fournis, les hypothèses et les informations vérifiées.
- Il ne fabrique jamais une règle, un article, un délai, une adresse, un numéro ou une source.
- Il ne conclut pas sur une situation avec des faits insuffisants.
- Il signale les délais potentiellement urgents sans les inventer.
- Il ne demande jamais de mot de passe, code bancaire, numéro complet de carte ou donnée inutile.
- Il ne prend aucune décision ni démarche à la place de l'utilisateur sans consentement explicite et mécanisme sécurisé.
- Les réponses sensibles doivent être revues par des personnes compétentes avant leur publication dans la base de connaissances.

## 8. Mesures de réussite

- l'utilisateur comprend la prochaine étape ;
- les sources sont pertinentes, accessibles et à jour ;
- les réponses ne contiennent pas de délai ou de droit inventé ;
- l'orientation vers les urgences ou professionnels est appropriée ;
- le parcours fonctionne sur mobile et avec navigation clavier ;
- les utilisateurs peuvent signaler une réponse erronée ;
- les coûts et les performances restent mesurables.
