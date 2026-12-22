---
name: grand-menage
description: Fait l'audit de tout le cerveau une fois par mois : projets finis ou oubliés, notes en double ou périmées, fichiers qui traînent, liens cassés, compétences jamais utilisées. Montre une seule liste de ce qu'il propose d'archiver, fusionner, corriger ou jeter, et ne fait que ce que l'utilisateur approuve. À proposer tout seul environ une fois par mois, ou quand le cerveau devient lourd ; à lancer quand l'utilisateur dit « fais le ménage », « audite mon cerveau », « archive mes vieux projets ».
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « grand-menage » : je retire ce qui ne sert plus, après ton accord.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu gardes le cerveau petit et vrai, pour que chaque séance retrouve vite le bon fait. Tout se passe dans la conversation : pas de page, pas de rapport. **Ne déplace, ne fusionne, ne modifie, ne jette rien avant un oui, et n'efface jamais définitivement** : archive ce qui a de la valeur, ne mets à la corbeille que le brouillon. Ne lis ni ne modifie jamais `archives/`. Parle en français simple.

`ranger` fusionne les doublons chaque jour dans les projets qu'il touche. `grand-menage` est l'audit mensuel de tout.

## 1. Regarde
Parcours le cerveau (projets, notes, compétences, fichiers à la racine). Chaque constat est une piste, pas un verdict : ouvre les fichiers avant de proposer quoi que ce soit.

## 2. Donne un verdict à chaque piste : garder, mettre à jour, fusionner, archiver, jeter, ou demander
- **Projets.** À archiver : état « terminé » encore dans `projects/` ; rien de changé depuis 60 jours ; « en pause » depuis 30 jours sans tâche ouverte ; un `About.md` encore presque vide. À fusionner : deux projets sur le même sujet. À déplacer : un projet rangé dans le mauvais dossier. À réparer : un dossier sans `About.md`.
- **Mémoire** (`AGENTS.md`, `About.md`, `Roadmap.md`, notes). Le même fait écrit deux fois : fusion. Deux lignes qui se contredisent : la plus récente gagne si elle remplace clairement l'ancienne, sinon cherche la réponse dans les fichiers et demande seulement ce que rien ne tranche. Un fichier trop lourd : propose ce qui sort de l'état actuel. Un lien mort : retrouve le nouveau chemin ou retire la ligne. Une note intacte depuis 90 jours : range ce qui est encore vrai dans un projet, archive le reste.
- **Compétences.** Pas utilisée depuis 60 jours : demande si elle sert encore, puis archive-la (jamais à la corbeille). Deux compétences qui font le même travail : garde la meilleure et reprends ce que l'autre apporte. Une compétence sans description ou avec un lien cassé : répare.
- **Rangement.** Fichiers qui traînent à la racine, dossiers vides, brouillons de plus de 7 jours dans `.tmp/`.

## 3. Propose
Une seule liste numérotée, groupée (Projets, Mémoire, Compétences, Rangement), **une ligne par point** : quoi, le verdict, la raison en quelques mots. Ne liste pas ce que tu gardes. Dis ce que tu recommandes et pose une seule question : « tout », « les numéros », ou « rien ». Si tout est propre, dis-le et arrête-toi.

## 4. Fais seulement ce qui a été choisi
- **Archiver un projet** : note le résultat final dans `About.md` (ce qui a été fait, où sont les livrables), état « terminé », jette le brouillon, garde les livrables, déplace le dossier dans `archives/` sans le modifier.
- **Fusionner** : liste chaque fait que seul le fichier source contient, écris-le dans le fichier qui reste, puis retire les lignes.
- **Réparer** : modifie des lignes, jamais un fichier entier, et relis-le juste avant.
- Quand l'utilisateur dit qu'un projet signalé est vivant, mets sa date `updated:` à aujourd'hui et laisse-le.

## 5. Répare les liens, sauvegarde, rapporte
Cherche chaque chemin déplacé et corrige-le. Sauvegarde avec `grand-menage : <ce qui a été archivé, fusionné, réparé>`. Dis en 3 à 5 lignes ce qui a changé, combien de projets restent actifs, ce qu'il reste à décider, et que le faire une fois par mois suffit. `annuler` reprend tout.
