# CLAIR — Modèle de connaissances et fonctionnement de l'IA

## Objectif

L'IA ne doit pas répondre à partir de sa seule mémoire générale lorsqu'une question porte sur un droit, une démarche, un délai ou un recours. Elle doit d'abord rechercher dans une bibliothèque documentaire contrôlée, puis construire une réponse à partir des passages retrouvés.

Cette approche est un système de génération augmentée par récupération documentaire (RAG).

## Chaîne de traitement

1. **Compréhension initiale** : accepter une description précise, une phrase vague, un récit désordonné, une inquiétude ou l'absence de mots pour décrire le problème. Ne pas exiger une catégorie.
2. **Aide à l'expression** : si le récit est flou, proposer une amorce simple et concrète. Aider à reconstituer les événements sans suggérer une version des faits.
3. **Reformulation progressive** : résumer ce qui a été compris, distinguer faits, ressentis, hypothèses et inconnues, puis demander confirmation.
4. **Clarification** : poser une seule question à la fois, avec des mots courants. Accepter « je ne sais pas », une réponse partielle ou le souhait de passer.
5. **Qualification provisoire** : identifier une ou plusieurs pistes sans présenter une hypothèse comme un diagnostic établi.
6. **Recherche documentaire** : interroger la base par mots-clés et recherche sémantique, avec filtres par domaine, territoire, statut et date.
7. **Contrôle des sources** : ne retenir que des documents publiés ou validés, pertinents et non expirés.
8. **Synthèse** : produire une explication simple en s'appuyant sur les passages sélectionnés.
9. **Traçabilité** : afficher les sources utilisées et les dates de vérification.
10. **Retour utilisateur** : recueillir un avis facultatif pour repérer les réponses incomplètes ou peu claires.

## Hiérarchie des connaissances

- **Niveau A — Autorité** : texte officiel en vigueur, décision ou publication d'une autorité compétente.
- **Niveau B — Institutionnel** : fiche pratique d'une administration, autorité indépendante ou médiateur compétent.
- **Niveau C — Spécialisé** : organisme reconnu, association spécialisée ou doctrine explicative, toujours identifiée comme telle.
- **Niveau D — Contribution** : retour utilisateur ou contenu non vérifié. Ne peut jamais fonder seul une réponse de droit ou une règle de procédure.

En cas de contradiction, l'IA ne tranche pas seule : elle signale le conflit et privilégie la vérification humaine ou la source d'autorité.

## Structure documentaire minimale

Chaque document ou fiche de connaissance comporte :
- un identifiant stable ;
- un titre et un domaine ;
- un texte ou extrait source ;
- une URL canonique ;
- un organisme auteur ;
- un type de source ;
- un territoire et un public ;
- une date de publication/mise à jour, si disponible ;
- une date de dernière vérification ;
- un statut éditorial ;
- une date de prochaine revue ;
- les sujets, mots-clés et références juridiques ;
- les limites et exceptions ;
- une version et un historique.

Les documents importés doivent conserver leur provenance. Les extraits doivent être limités à ce qui est nécessaire et respecter les conditions d'utilisation et droits applicables.

## Règles de réponse

- Répondre uniquement dans la mesure où les sources disponibles le permettent.
- Ne jamais interpréter l'incapacité à expliquer comme un manque de coopération ou comme la preuve d'une situation particulière.
- Ne pas pousser l'utilisateur vers une catégorie avant d'avoir compris suffisamment les faits.
- Ne jamais poser une question suggestive qui introduit des faits ou des accusations absents du récit.
- Si la personne ne parvient pas à préciser, proposer une autre manière de raconter ou expliquer honnêtement ce qui ne peut pas encore être déterminé.
- Citer les sources pertinentes à proximité des affirmations qu'elles soutiennent.
- Distinguer les faits déclarés par la personne, les hypothèses et les règles vérifiées.
- Ne pas inventer de délai, de numéro d'article, de coordonnées ou de procédure.
- Si aucune source fiable n'est trouvée, l'indiquer et orienter vers un interlocuteur compétent.
- Pour une règle susceptible d'avoir changé, vérifier la page officielle en direct ou s'abstenir de donner une certitude.
- Ne jamais transformer un cas général en conclusion définitive sur un dossier individuel.

## Recherche en direct

Une recherche web en direct peut compléter la bibliothèque pour :
- vérifier une mise à jour récente ;
- trouver un interlocuteur local ;
- retrouver une page officielle spécifique ;
- détecter qu'une fiche de connaissance est devenue obsolète.

La recherche en direct ne doit pas ouvrir la porte à des sites quelconques comme fondement d'une réponse sensible. Les résultats doivent être filtrés, attribués et vérifiés.

## Apprentissage contrôlé

Les répétitions et retours ne changent pas automatiquement la base de connaissances.
Ils peuvent produire des suggestions éditoriales :
- sujet fréquemment demandé ;
- question de clarification manquante ;
- réponse mal comprise ;
- lien cassé ;
- contenu à actualiser.

Toute modification de connaissance passe par une vérification de source et une validation avant publication.

## Évaluation

Créer un jeu de tests par domaine, avec pour chaque cas :
- la question initiale ;
- les précisions nécessaires ;
- les sources attendues ;
- les éléments que la réponse doit impérativement mentionner ;
- les erreurs interdites ;
- le résultat attendu et le niveau de prudence.

Les mises à jour du modèle, des prompts ou de la bibliothèque doivent faire repasser les tests critiques.
