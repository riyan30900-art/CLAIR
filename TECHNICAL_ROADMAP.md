# CLAIR — Architecture produit et feuille de route

## Positionnement

**CLAIR est un assistant personnel qui aide à résoudre les problèmes du quotidien et peut préparer ou effectuer certaines tâches avec l'autorisation explicite de l'utilisateur.**

Promesse : comprendre une situation, transformer le problème en plan d'action, préparer les démarches et garder le fil jusqu'à la prochaine étape.

## Principes de conception

- L'accueil est centré sur le récit libre, pas sur la création d'un dossier administratif.
- L'utilisateur n'a pas à choisir un domaine, un niveau de priorité ou un titre avant de commencer.
- Une « situation » est le modèle métier ; le dossier est seulement son espace de suivi persistant si l'utilisateur le souhaite.
- Les étapes doivent venir d'une analyse justifiée ou être explicitement présentées comme des repères génériques. Pas de fausse personnalisation.
- L'assistant distingue toujours ce qu'il sait, ce qu'il suppose, ce qu'il doit vérifier et ce qu'il ignore.
- Toute action ayant un effet extérieur est préparée, prévisualisée puis confirmée par l'utilisateur.

## Architecture fonctionnelle

### 1. Comprendre
- récit libre, sans catégorie obligatoire ;
- questions de clarification courtes, une par une ;
- distinction entre faits rapportés, suppositions, inquiétudes et éléments inconnus ;
- détection des urgences et orientation humaine lorsque nécessaire.

### 2. Analyser
- résumé modifiable et confirmé par l'utilisateur ;
- informations manquantes ;
- options possibles et conséquences à vérifier ;
- sources, date de consultation, niveau de confiance et limites.

### 3. Organiser
- un dossier par situation ;
- objectifs, tâches, échéances, documents utiles et personnes/organismes concernés ;
- état de chaque tâche ;
- notes de suivi et historique des changements.

### 4. Préparer
- brouillons de courriers, emails et messages ;
- listes de pièces ;
- formulaires préparatoires ;
- comparatifs et calendriers.

### 5. Agir avec autorisation
- afficher précisément l'action, le destinataire et le contenu ;
- demander une validation explicite juste avant l'envoi ou la soumission ;
- ne jamais envoyer, acheter, réserver, annuler, publier ou transmettre un document sans accord ;
- conserver une trace de l'action confirmée ;
- proposer une annulation ou un moyen de correction lorsque possible.

### 6. Suivre
- ajouter une réponse reçue ou un événement nouveau ;
- mettre à jour le résumé et les tâches ;
- signaler les échéances à revérifier ;
- conserver la continuité du dossier sans prétendre qu'une démarche a réussi avant confirmation.

## Modules de navigation envisagés

- Accueil / nouvel objectif
- Mes dossiers
- Mes tâches
- Documents et brouillons
- Sources et ressources
- Paramètres / confidentialité

Les domaines sont des repères facultatifs : vie quotidienne ; travail et carrière ; argent et contrats ; famille et entourage ; démarches ; projets et décisions.

## Architecture technique progressive

### Version actuelle — prototype statique
- HTML, CSS, JavaScript ;
- création de dossier ;
- tâches génériques modifiables ;
- notes de suivi ;
- mémoire de session par défaut ;
- stockage local facultatif activé par consentement ;
- aucune IA distante, aucun compte, aucun backend et aucune action externe.

### Prochaine version — moteur d'accompagnement
- moteur de dialogue séparé de l'interface ;
- schéma de dossier stable et versionné ;
- clarification progressive ;
- plan d'action adapté par règles explicites ;
- fiches de connaissance sourcées et datées ;
- export local du dossier ;
- tests de scénarios et tests d'accessibilité.

### Version ultérieure — services connectés
À étudier seulement après validation du besoin :
- comptes et synchronisation multi-appareils ;
- stockage chiffré et contrôle d'accès ;
- traitement de documents avec masquage des données sensibles ;
- recherche web et bases documentaires vérifiées ;
- intégrations email, calendrier et démarches partenaires ;
- exécution d'actions avec consentement granulaire.

## Confidentialité et sécurité

- minimisation des données ;
- session seule par défaut ;
- stockage local uniquement après choix explicite ;
- information claire sur le fait qu'un appareil partagé expose les données locales ;
- possibilité de supprimer/exporter les dossiers ;
- pas de collecte de secrets, mots de passe ou numéros bancaires complets ;
- pas d'envoi à un modèle externe sans information et accord appropriés ;
- aucune action externe silencieuse ;
- données sensibles et décisions à fort enjeu : contrôle humain, sources officielles et limites explicites.

## Critères d'acceptation du prototype

- créer un dossier avec ou sans titre ;
- voir le dossier dans la liste ;
- ouvrir et consulter son résumé ;
- ajouter, cocher et décocher des tâches ;
- ajouter des notes ;
- supprimer un dossier ;
- conserver les données après rechargement seulement si l'utilisateur a choisi le stockage local ;
- afficher clairement les limites du prototype ;
- fonctionner sur mobile et clavier.

## Hors périmètre actuel

- aucune promesse de résolution automatique ;
- aucune IA conversationnelle active ;
- aucun envoi d'email ou de formulaire ;
- aucun accès aux comptes personnels ;
- aucune synchronisation cloud ;
- aucun coût ou abonnement ajouté.
