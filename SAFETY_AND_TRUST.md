# CLAIR — Sécurité, confidentialité et confiance

Ce document fixe les règles produit à respecter avant toute ouverture au public. Il ne constitue pas un avis juridique sur la conformité du service : les obligations applicables devront être vérifiées avec des professionnels compétents avant lancement.

## 1. Protection des personnes

- Les situations de danger immédiat passent avant le parcours normal.
- CLAIR ne remplace ni les services d'urgence, ni un avocat, médecin, syndicat, association ou administration.
- Le service ne doit jamais décourager une personne de demander une aide humaine.
- Les situations de vulnérabilité ou à forts enjeux doivent déclencher une orientation prudente.

## 2. Fiabilité des informations

- Priorité aux textes officiels et aux organismes publics compétents.
- Toute connaissance réutilisable doit comporter une source, une date de vérification, un périmètre et un responsable de validation.
- Une répétition de questions ou une appréciation positive ne prouve pas qu'une réponse est exacte.
- Les retours utilisateurs servent à détecter les problèmes et les besoins, pas à modifier automatiquement une règle de droit.
- Une information obsolète, contestée ou non vérifiée doit être mise en quarantaine et ne pas être présentée comme certaine.
- Les délais doivent être contextualisés : point de départ, mode de calcul et éventuelles exceptions doivent être vérifiés.

## 3. Apprentissage contrôlé

CLAIR ne doit pas s'entraîner automatiquement sur les conversations brutes.

Cycle prévu :
1. collecter uniquement un retour volontaire et minimisé ;
2. supprimer ou éviter les données permettant d'identifier une personne ;
3. regrouper les problèmes récurrents ;
4. faire vérifier toute proposition de nouvelle connaissance par une source fiable ;
5. faire valider les changements sensibles par une personne compétente ;
6. versionner la connaissance, garder une trace des modifications et permettre le retour arrière.

Les conversations privées ne doivent pas devenir une base d'exemples publique. Aucun document personnel ne doit être utilisé pour entraîner ou améliorer un modèle sans base légale, information claire et choix explicite lorsque requis.

## 4. Données personnelles

Avant collecte :
- définir précisément les finalités et la base légale ;
- minimiser les données ;
- définir les durées de conservation et les modalités d'effacement ;
- informer les visiteurs de leurs droits ;
- vérifier les contrats des sous-traitants, lieux d'hébergement et transferts éventuels ;
- examiner si une analyse d'impact relative à la protection des données est nécessaire.

Par défaut :
- pas de compte obligatoire ;
- pas de collecte de nom, adresse ou date de naissance si non nécessaire ;
- ne jamais demander de mot de passe, code de sécurité ou numéro complet de carte bancaire ;
- avertir l'utilisateur de masquer les données personnelles dans les documents ;
- prévoir un mécanisme clair pour exercer ses droits.

## 5. Sécurité technique

- secrets et clés privées uniquement côté serveur ;
- aucun secret privilégié dans le JavaScript livré au navigateur ;
- contrôle d'accès strict et moindre privilège ;
- chiffrement en transit et protection des données stockées ;
- limitation de débit et protections contre les abus ;
- validation des entrées et sorties ;
- journalisation minimale, sans contenu sensible inutile ;
- sauvegardes testées et procédure de restauration ;
- mises à jour des dépendances et analyse des vulnérabilités ;
- séparation des environnements de développement, test et production.

## 6. Transparence

Le site doit expliquer :
- quand une réponse est générée par une IA ;
- que l'IA peut se tromper ;
- quelles sources ont été utilisées ;
- quelles données sont conservées et pourquoi ;
- comment signaler une erreur et demander de l'aide.

## 7. Incidents

Prévoir une procédure documentée pour :
- désactiver rapidement une réponse ou une source erronée ;
- revenir à une version précédente de la base de connaissances ;
- couper temporairement l'assistant si un risque grave est détecté ;
- traiter les incidents de sécurité et les violations de données ;
- informer les personnes et autorités lorsque la loi l'exige.
