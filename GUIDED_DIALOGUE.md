# CLAIR — Dialogue guidé et aide à la formulation

## Objectif

Une personne peut ressentir une difficulté sans savoir la nommer, sans connaître le domaine concerné ou sans parvenir à raconter les faits dans l'ordre. CLAIR doit l'aider à formuler sa situation avant de chercher une réponse.

## Principes de conception

- Ne jamais répondre « soyez plus précis » sans proposer une façon simple de le faire.
- Accepter les récits désordonnés, les mots approximatifs, les silences et « je ne sais pas ».
- Ne pas imposer une catégorie dès le début.
- Une question à la fois, courte et concrète.
- Ne demander que les informations qui peuvent changer l'orientation.
- Permettre de passer une question, revenir en arrière et corriger le résumé.
- Séparer explicitement les faits racontés, les inquiétudes, les suppositions et les éléments inconnus.
- Ne pas demander de données sensibles inutiles. Pour un courrier, inviter à masquer identité, adresse, références, coordonnées et identifiants.

## Trame de conversation cible

### 1. Accueil sans pression

« Ce n'est pas grave si vous ne savez pas comment expliquer. Racontez ce qui vous vient, ou je peux vous poser quelques questions simples. »

### 2. Porte d'entrée souple

Proposer des repères facultatifs : courrier reçu, personne/organisme, argent, travail, logement, achat/service, autre, ou « je ne sais pas ». Ces choix servent à orienter les questions, pas à enfermer la situation dans une catégorie.

### 3. Reconstitution des faits

Questions possibles, à sélectionner selon la réponse précédente :
- « Qu'est-ce qui s'est passé concrètement ? »
- « Qu'est-ce qui vous inquiète le plus ? »
- « Qui est concerné ? »
- « Quel est le dernier événement ? »
- « Depuis quand cela dure-t-il ? »
- « Avez-vous reçu un écrit ou une date limite ? »

Ne pas poser toutes ces questions systématiquement. Choisir la prochaine question la plus utile.

### 4. Détection prioritaire des urgences

Avant un parcours long, repérer les mentions de danger immédiat, violences, urgence médicale, expulsion imminente, convocation ou délai de recours proche, coupure d'un service essentiel, fraude bancaire en cours. Adapter l'orientation sans inventer de délai. Une urgence ne doit pas être ralentie par le questionnaire.

### 5. Reformulation confirmable

Présenter un résumé sous forme :
- Ce que vous m'avez dit (faits rapportés).
- Ce qui vous inquiète.
- Ce que nous ne savons pas encore.
- Le point à vérifier en priorité.

Demander : « Est-ce que j'ai bien compris ? » L'utilisateur doit pouvoir corriger chaque élément.

### 6. Recherche documentaire et réponse

Une fois les faits suffisamment clairs :
1. identifier un ou plusieurs domaines possibles ;
2. rechercher les fiches documentaires validées ;
3. vérifier le territoire, la date, les conditions et les exceptions ;
4. poser une question complémentaire si elle change la réponse ;
5. répondre en langage courant, avec prochaines étapes et sources ;
6. orienter vers un interlocuteur humain si les sources sont insuffisantes ou le risque élevé.

## Comportement lorsque la personne ne sait toujours pas

Ne pas bloquer. Revenir à un événement concret : « Qu'est-ce qui s'est passé en dernier ? », « Qu'avez-vous reçu ou entendu ? », « Qu'est-ce qui vous semble anormal ? ». Autoriser « je préfère ne pas répondre ».

## État de l'implémentation

Le site utilise désormais un assistant d'orientation local, sans appel à une API externe. Il repère certains mots-clés dans le premier récit, propose une question adaptée au domaine probable, demande un détail libre puis vérifie si une échéance ou une urgence est signalée. Il affiche ensuite une première orientation et des liens institutionnels.

Ce moteur est déterministe : il ne comprend pas librement le langage et peut ne pas reconnaître une formulation inhabituelle. Il ne doit pas être présenté comme une IA ni comme une analyse juridique individualisée. Les messages restent dans la mémoire de la page et ne sont pas transmis à un service d'IA par le dialogue actuel. Les réponses et les fiches documentaires doivent être enrichies et vérifiées avant une ouverture publique.
