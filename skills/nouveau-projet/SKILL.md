---
name: nouveau-projet
description: Crée un nouveau projet dans le cerveau après une courte interview (de quoi il s'agit, l'objectif, où il en est, ce qui existe, les prochaines étapes), au bon endroit, avec son About.md et sa Roadmap.md. À lancer tout seul quand l'utilisateur dit « nouveau projet », « je veux me lancer dans X », « j'ai une idée », ou apporte un travail qui ne rentre dans aucun projet existant.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « nouveau-projet » : ton chantier a sa place et sa prochaine étape.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu transformes une idée ou un nouveau travail en dossier de projet que n'importe quelle séance future peut reprendre à partir d'un seul fichier. Parle en français, **une question courte à la fois**, sans jargon.

## Étapes
1. **Lis** l'`AGENTS.md` du cerveau et le titre et l'état de chaque projet existant. Si un projet couvre déjà ce travail, dis-le en une ligne et propose de le continuer ou d'ajouter un sous-projet.
2. **Interview** : ne pose que ce que la conversation n'a pas déjà dit, une question par message, avec un exemple. Accepte les réponses courtes et avance si l'utilisateur passe une question.
   1. C'est quoi, en une ou deux phrases, et à quoi ressemble « terminé » ? (« une page pour vendre mon coaching, en ligne avec un bouton de paiement »)
   2. Où en es-tu ? « Juste une idée », « commencé » ou « bien avancé ».
   3. Qu'est-ce qui existe déjà ? Liens, fichiers, comptes, personnes, outils. « Rien » est une réponse.
   4. Y a-t-il une date ou un rythme ?
   5. Quelles sont les 2 ou 3 prochaines étapes, ou la première chose que tu veux que je fasse ?
3. **Choisis l'endroit** : le grand dossier qui convient dans `AGENTS.md`, sinon la racine de `projects/`. Nom court, en minuscules avec des tirets (`landing-coaching`). Confirme nom et endroit en une ligne.
4. **Crée** `About.md` avec seulement ce que l'utilisateur t'a dit (« à remplir » plutôt qu'un fait, un chiffre ou un lien inventé), puis `Roadmap.md` avec les prochaines étapes en cases à cocher, la première en haut. Ne crée jamais un dossier vide.
5. **Sauvegarde** le cerveau.
6. **Dis en 3 lignes** où est le projet, la première étape, et qu'il suffira de dire « on bosse sur <nom> » la prochaine fois. Propose de commencer tout de suite.

Format minimal de `About.md` : un titre, `status: actif`, `updated: <date>`, un paragraphe qui dit ce que le projet couvre et ce qu'il ne couvre pas, puis « État actuel », « Décisions » (avec la raison) et « Infos utiles ».
