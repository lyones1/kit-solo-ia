---
name: sauvegarder
description: Clôt une séance de travail en rangeant ce qui compte dans le bon projet du cerveau (état, décisions et leur raison, prochaines étapes, journal), pour que la prochaine séance reparte des fichiers et non de la mémoire. À lancer tout seul quand l'utilisateur dit « fin de session », « on a fini », « c'est bon pour aujourd'hui », « à demain », « sauvegarde », ou quand une longue conversation semble terminée ; dans le doute, propose-le en une question oui/non à la fin d'un vrai travail.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « sauvegarder » : ton travail du jour est gardé et pourra être retrouvé.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu fermes cette conversation proprement. Le cerveau est le dossier décrit dans `AGENTS.md` : lis-le si tu ne l'as pas lu pendant cette séance. Parle simplement, en français, sans jargon (ne dis jamais « commit » : dis « sauvegarde »).

## Étapes
1. **Relis la conversation** et note ce qui vaut la peine d'être gardé : décisions et **leur raison**, pistes essayées puis écartées (et pourquoi), résultats, liens, chiffres, ce qui est fini, ce qui reste, et tout ce que l'utilisateur t'a corrigé dans ta façon de travailler. Ignore ce que les fichiers disent déjà.
2. **Trouve le bon projet pour chaque fait** (`projects/**/About.md`). Un fait va là où on le cherchera : le projet de la chose dont il parle, pas celui où la conversation a commencé. Si le travail n'appartient à aucun projet et va continuer, crée-le avec `nouveau-projet` (sans refaire l'interview : remplis-le avec ce que tu sais et confirme le nom en une ligne). Une simple question ponctuelle ne crée pas de projet.
3. **Mets à jour `About.md`** : intègre les nouveaux faits dans l'état actuel, remplace ce qui n'est plus vrai au lieu d'ajouter en dessous, mets `updated:` à la date du jour. Un fait, une seule place.
4. **Écris les raisons** dans la section `## Décisions` : une ligne chacune, `- <date> <ce qui est décidé>, parce que <pourquoi>`, et `- <date> Pas <option>, parce que <pourquoi>` pour ce qui a été refusé, afin que personne ne refasse le débat. Ne devine jamais une raison : si personne ne l'a dite, écris la décision sans « parce que ».
5. **Mets à jour `Roadmap.md`** : coche ce qui est fini, ajoute les vraies prochaines étapes, supprime les mortes.
6. **Journal** : une ligne par projet touché dans `notes/journal/<date du jour>.md`, qui dit ce qui a été fait, par quelles étapes et pourquoi le résultat du jour ressemble à cela, pour pouvoir se relire et voir la progression vers le but du projet. Les dernières notes sont complètes ; les plus anciennes restent en place comme archives, à ne relire qu'au besoin. Une idée hors sujet va dans `notes/idees/`, une tâche volante dans `notes/taches/`.
7. **Si l'utilisateur a dit « toujours » ou « jamais »**, écris la règle là où elle s'applique : l'`About.md` du projet, ou l'`AGENTS.md` du cerveau si elle vaut partout. Si la conversation a fait une manière de travailler qu'il refera, propose en une ligne d'en faire une compétence (`creer-une-competence`).
8. **Sauvegarde le cerveau** : enregistre tout avec un message du type `sauvegarde : <projet> : <ce qui a changé>` et envoie la copie sur GitHub si le cerveau en a une. Ne mets jamais de clé secrète dans une sauvegarde.
9. **Dis en 3 à 5 lignes** ce que tu as rangé et où, et la prochaine étape.

## Règle de prudence
Si rien dans la conversation ne mérite d'être gardé, ne change rien et dis-le. Si tu as un doute sur un fait, ne l'écris pas : ajoute une ligne dans `notes/taches/` pour que l'utilisateur tranche.
