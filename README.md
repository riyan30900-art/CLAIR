# CLAIR

**Votre assistant personnel pour résoudre les problèmes du quotidien.**

CLAIR doit aider chacun à comprendre une situation, décider quoi faire, préparer des actions et garder le fil jusqu'à sa résolution. L'espace de suivi reste un outil au service de la personne, pas le centre de l'expérience.

## Nouvelle orientation produit

CLAIR évolue d'un outil d'orientation vers un copilote personnel du quotidien. Il n'est pas limité au droit ou aux démarches administratives.

### Les six capacités visées

1. **Comprendre** — recueillir un récit libre et clarifier les faits.
2. **Analyser** — identifier les informations manquantes, les risques et les options à vérifier.
3. **Organiser** — conserver les faits utiles, les étapes choisies, les documents et les échéances dans un espace de suivi facultatif.
4. **Préparer** — préparer des courriers, messages, formulaires et comparatifs.
5. **Agir** — effectuer certaines tâches uniquement avec l'autorisation explicite de l'utilisateur.
6. **Suivre** — reprendre le dossier à partir des réponses et événements nouveaux.

## État de la version actuelle

Le site contient un prototype front-end responsive avec :
- description libre d'une situation sans catégorie ni niveau de priorité imposés ;
- aide à commencer lorsque l'utilisateur ne sait pas comment expliquer ;
- création d'un espace de suivi facultatif ;
- deux repères génériques et modifiables, clairement non personnalisés ;
- vue d'ensemble des prochaines étapes, toutes situations confondues ;
- suivi des tâches depuis le dossier ou la vue d'ensemble ;
- ajout de notes de suivi ;
- suppression d'un dossier après confirmation ;
- export d'un dossier au format texte UTF-8 ;
- conservation en mémoire de session par défaut ;
- enregistrement dans le navigateur uniquement si l'utilisateur coche explicitement cette option.

**Limites actuelles :** il n'y a pas encore d'IA conversationnelle, de recherche automatique, de synchronisation entre appareils, de compte utilisateur ni d'exécution de démarches externes. Les listes de tâches sont des points de départ génériques, pas des recommandations individualisées. Aucune action externe n'est effectuée.

## Confidentialité et sécurité

- Aucun dossier n'est envoyé à un serveur par cette version statique.
- Par défaut, les dossiers restent en mémoire pendant la session du navigateur.
- Si l'utilisateur active l'option, les données sont enregistrées dans le stockage local du navigateur sur cet appareil.
- Les données locales peuvent être accessibles à une autre personne utilisant le même profil de navigateur ; ne pas activer l'enregistrement sur un appareil partagé.
- Ne pas saisir de mots de passe, données bancaires complètes ou informations médicales détaillées.
- Aucune action externe ne doit être réalisée sans présentation de l'action et validation explicite.

## Tests automatisés

Les tests navigateur utilisent Playwright sur Chromium desktop et un format mobile émulé. Ils vérifient notamment la création et la suppression de dossiers, le consentement au stockage local, la protection contre l'injection HTML, le suivi des tâches, l'export du dossier, la navigation clavier et l'affichage sur petit écran.

Pour lancer les tests en local (Node.js requis) :

```bash
npm install
npx playwright install chromium
npm test
```

Une intégration continue GitHub Actions lance également ces tests à chaque mise à jour de la branche principale et lors des pull requests.

## Technologies et coûts

Le prototype reste un site statique HTML/CSS/JavaScript, sans clé API et sans service payant obligatoire. Le déploiement Vercel existant peut continuer à servir le site statique dans les limites de l'offre utilisée.

## Structure

- `index.html` — page d'accueil et espace de création des dossiers.
- `styles.css` — identité visuelle et mise en page responsive.
- `app.js` — création, affichage, tâches, notes et stockage local facultatif.
- `knowledge/` — premières fiches documentaires, conservées comme ressources à vérifier.

## Prochaines étapes

1. Valider le parcours de description libre et d'aide à la formulation sur ordinateur et mobile.
2. Concevoir un moteur de clarification qui distingue faits, hypothèses et questions ouvertes.
3. Ajouter un moteur de plans d'action sourcés, avec statut de vérification des sources.
4. Faire de l'espace de suivi une mémoire utile de la situation, et non une liste artificielle de tâches.
5. Étudier une synchronisation sécurisée uniquement après définition du modèle de données, des règles de confidentialité et des coûts.
6. Ajouter des actions externes limitées, révocables et confirmées une par une.

## Avertissement

CLAIR est un prototype en construction. Il ne remplace pas un professionnel, une administration, un service d'urgence ou un conseil personnalisé. Les décisions importantes et les échéances doivent être vérifiées auprès de sources compétentes.
