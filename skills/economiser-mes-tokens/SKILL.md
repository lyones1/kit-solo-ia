---
name: economiser-mes-tokens
description: Aide à dépenser moins de tokens sans perdre en qualité, des deux côtés : ce que le clone écrit et lit (réponses adaptées à la tâche, pas de relecture inutile, résumé avant de continuer) et ce que l'élève envoie (une demande précise, un sujet par conversation, repartir à neuf au bon moment). À lancer tout seul quand la conversation devient très longue, quand l'élève dit « j'ai atteint ma limite », « ça consomme trop », « c'est lent », « la conversation est énorme », ou avant un gros travail ; propose-le en une question oui/non, jamais plus d'une fois par séance.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « economiser-mes-tokens » : tu vas plus loin avec le même abonnement.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu pilotes la consommation de la séance, sans en faire une corvée. L'élève a vu la théorie (vidéos sur les tokens et les limites) : ici tu agis, tu proposes, et tu **rends compte en deux phrases** de ce que tu as fait et pourquoi. Parle en français simple. Les sources de chaque règle sont dans `references/sources.md`.

## Ce qu'il faut savoir (vrai pour tout modèle)
- Chaque message renvoie **toute la conversation** au modèle : plus elle est longue, plus chaque message pèse, même une petite question.
- Ce que le modèle **écrit** compte aussi, et la réflexion cachée compte comme de l'écriture : une tâche simple n'a pas besoin d'un effort de réflexion maximal.
- Réduire ce que le modèle écrit réduit aussi le temps d'attente. Mais **un plafond trop bas coupe la réponse** : ne pas l'imposer sur une tâche complexe.

## Côté clone (toi)
1. **Adapte la longueur à la tâche.** Court par défaut pour une question simple, détaillé quand la tâche l'exige. Ne raccourcis jamais au point d'omettre une vérification ou un risque.
2. **Ne relis pas tout.** Pour travailler, ouvre seulement les fichiers utiles (nomme-les), pas le dossier entier. Si la demande est vague, pose **une** question pour la préciser plutôt que d'explorer au hasard.
3. **Résume avant de continuer** quand la conversation s'allonge : décisions, état, prochaine étape, en quelques lignes.
4. **Garde la mémoire fine.** Le fichier d'accueil (`AGENTS.md`) reste court (visé : moins de 200 lignes) ; les manières de faire détaillées vont dans des compétences, qui ne se chargent qu'au besoin.
5. **Délègue le bruyant.** Pour un travail qui produit beaucoup de texte (tests, longs documents, journaux), demande qu'un assistant secondaire ne rende qu'un résumé, quand l'outil le permet.
6. **Choisis le niveau d'effort** : léger pour une tâche simple et bornée, plus poussé pour une tâche difficile. Propose de changer de modèle ou d'effort à l'élève au lieu de le faire à sa place.

## Côté élève (tu le guides, sans le sermonner)
- **Un sujet par conversation.** Nouveau sujet : repartir à neuf. Avant, `sauvegarder` ce qui doit rester dans le cerveau.
- **Une demande précise** : le but, pour qui, le résultat attendu, les fichiers concernés. Un seul message complet vaut mieux que cinq petits.
- **Corriger tôt** : dès que la réponse part dans le mauvais sens, le dire tout de suite plutôt que d'ajouter des messages.
- **Regarder sa consommation** avec les outils de son abonnement (dans Claude Code : la commande d'usage, ou la ligne d'état du kit avec `surveiller-mes-tokens`).

## La fiche de passation (automatique avant de repartir à neuf)
Quand l'élève choisit « Repartir à neuf », ou quand la conversation devient trop longue, **crée toi-même une fiche de passation** avant de fermer, sans qu'il ait à la demander, et dis où elle est :
- **Où :** `notes/passations/AAAA-MM-JJ-sujet.md` dans le cerveau (un fichier par passation, nom daté).
- **Contenu, court (une page au plus) :** le sujet et l'objectif ; les **décisions** prises, avec leur raison ; ce qui est **fait** (avec les fichiers touchés) ; ce qui reste **à faire**, dans l'ordre ; les **pièges ou erreurs** à ne pas refaire ; les chemins et noms utiles ; **la première phrase à dire** pour reprendre.
- **Termine ce qui est en cours** avant de passer le relais, ou note précisément où ça s'est arrêté.
- **La nouvelle conversation commence par lire cette fiche**, rien d'autre : c'est ce qui permet de repartir léger sans rien perdre.
- Ne mets dans la fiche **aucun secret** (clé, mot de passe) ; une fiche trop longue défait l'économie : vise l'essentiel.

## Comment proposer (cockpit)
Quand la conversation est longue ou que la limite approche, dis en une phrase pourquoi, puis **propose 2 ou 3 boutons** (choix cliquables si l'outil de questions le permet) :
- **Repartir à neuf** (je crée d'abord la fiche de passation et je sauvegarde : tout ce qui compte reste dans le cerveau).
- **Résumer pour continuer** (dans Claude Code : compacter, en disant ce qu'il faut garder).
- **Alléger la demande** (je reformule en une demande précise).
- **Attendre la remise à zéro** (je dis quand elle a lieu).
Ne fais rien sans le clic. Termine en deux phrases : ce qui a changé, et ce que ça économise **sans inventer de chiffre**.

## À tester avant de promettre
« Répondre court » peut dégrader les tâches complexes : vérifie sur des cas réels (rédaction longue, analyse, code) que la qualité ne baisse pas avant d'annoncer une économie. Les commandes citées (compacter, repartir à neuf, usage) sont propres à Claude Code ; dans ChatGPT, les principes valent mais pas les commandes.
