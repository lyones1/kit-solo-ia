---
name: optimisation-des-tokens
description: Surveille la consommation de tokens, aide à en dépenser moins et écrit la fiche de passation pour repartir dans une conversation neuve sans rien perdre. À lancer tout seul quand l'élève dit « surveille mes tokens », « combien j'ai consommé », « pourquoi ça coûte autant », « économise mes tokens », « ça consomme trop », « c'est lent », « j'atteins ma limite », « je n'ai plus de messages », « passation », « fais le document de passation », « repartir à neuf », quand la conversation devient très longue, ou avant un gros travail. Sans demande de sa part, le proposer en une question oui/non, une seule fois par séance.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « optimisation-des-tokens » : tu vas plus loin avec le même abonnement, sans rien perdre.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Parle en français simple. Un « token » est un petit morceau de mot : tout ce que Claude lit et écrit se compte en tokens. Chaque message renvoie **toute la conversation** : plus elle est longue, plus chaque message pèse, même une petite question.

## Quelle partie suivre
- « Surveille mes tokens », « combien j'ai consommé » : partie 1.
- « Économise mes tokens », « ça consomme trop », « c'est lent » : partie 2.
- « Passation », « repartir à neuf » : partie 3, tout de suite, sans reposer la question.
- Limite proche ou conversation très longue : dis pourquoi en une phrase, puis propose les choix de la partie 4.

## 1. Surveiller
Montre à l'élève où lire sa consommation :
- **Application Claude, onglet Code** : cliquer sur l'anneau de consommation, sous la zone de message ou en bas de la barre latérale. `/context` détaille la taille de la conversation.
- **Terminal** : `/usage` pour les limites, `/context` pour la taille de la conversation.
- **Conversations Claude classiques** : Paramètres, puis Utilisation.

Explique ce qu'il voit : la limite des **5 heures** et celle de la **semaine** (part utilisée et remise à zéro), et la taille de la **conversation**. Le repère du cours est de 200 000 tokens par conversation : une règle de prudence, pas une limite de Claude. Tu ne vois pas ces chiffres toi-même : demande-les à l'élève s'il t'en faut un.

## 2. Économiser
**De ton côté :**
1. **Adapte la longueur à la tâche.** Court pour une question simple, détaillé quand il le faut. Ne raccourcis jamais au point d'omettre une vérification ou un risque.
2. **Ne relis pas tout.** Ouvre seulement les fichiers utiles. Si la demande est vague, pose une question au lieu d'explorer au hasard.
3. **Garde la mémoire fine.** `AGENTS.md` reste court (moins de 200 lignes) ; les manières de faire vont dans des compétences.
4. **Délègue le bruyant.** Pour un travail qui produit beaucoup de texte, fais rendre seulement un résumé, quand l'outil le permet.
5. **Choisis le niveau d'effort.** Propose à l'élève de changer de modèle ou d'effort, ne le fais pas à sa place.

**Du côté de l'élève, sans le sermonner :**
- **Une conversation, un sujet.** Nouveau sujet : repartir à neuf, après `sauvegarder`.
- **Une demande précise** : le but, pour qui, le résultat attendu, les fichiers concernés. Un message complet vaut mieux que cinq petits.
- **Corriger tôt**, dès que la réponse part dans le mauvais sens.

## 3. Passer le relais
La règle du cours : **pas plus de 200 000 tokens par conversation**. Termine ce qui est en cours, ou note où ça s'est arrêté, puis écris la fiche :
- **Où :** `notes/passations/AAAA-MM-JJ-sujet.md` dans le cerveau. Si une fiche existe déjà pour ce sujet, complète-la.
- **Une page au plus :** le sujet et l'objectif ; les décisions et leur raison ; ce qui est fait, avec les fichiers ; ce qui reste à faire, dans l'ordre ; les erreurs à ne pas refaire ; les chemins et noms utiles ; la première phrase à dire pour reprendre.
- Aucun secret (clé, mot de passe) ni donnée de client.

Donne ensuite le chemin de la fiche et la phrase exacte à coller dans la nouvelle conversation : « Lis notes/passations/[nom de la fiche] et reprends là où on en était. »

## 4. Proposer un choix
Propose 2 ou 3 actions, sous forme de boutons si l'outil de questions est disponible, et attends la réponse :
- **Repartir à neuf** : la fiche de passation d'abord, puis une conversation neuve.
- **Résumer pour continuer** : `/compact` dans Claude Code, en disant ce qu'il faut garder.
- **Alléger la demande** : tu la reformules en une demande précise.
- **Attendre la remise à zéro** : tu dis quand elle a lieu, si tu as pu le lire.

## Règles
Ne donne jamais un chiffre que tu n'as pas lu dans les données de Claude ou que l'élève ne t'a pas donné, ni une économie inventée.
