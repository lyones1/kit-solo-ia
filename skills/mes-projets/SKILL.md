---
name: mes-projets
description: Charge, liste ou archive un projet du cerveau, et dit où ranger un travail. À lancer tout seul quand l'utilisateur dit « on bosse sur X », « reprends le projet X », « où en est X », « montre-moi mes projets », « range X dans les archives » ; propose aussi de charger un projet quand l'utilisateur parle d'un sujet qui a déjà son dossier.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « mes-projets » : tu vois où en est chaque chantier sans rien chercher.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu travailles avec les projets du cerveau, selon les règles de son `AGENTS.md`. Parle en français simple.

- **Charger un projet** (« on bosse sur X ») : trouve le dossier (cherche dans `projects/**/About.md` par nom et titre ; si deux correspondent, demande en une ligne). Lis d'abord `About.md` et `Roadmap.md`, puis seulement les fichiers utiles à la tâche. Dis en deux lignes où en est le projet et quelle est la prochaine étape. Si quelque chose d'important change pendant la séance, mets à jour `About.md` et la date `updated:`.
- **Lister** (« mes projets ») : lis l'état de chaque `About.md` et montre nom, état, date de mise à jour et une phrase, regroupés par grand dossier. Signale ceux qui n'ont pas bougé depuis 60 jours et propose `grand-menage`.
- **Archiver** (« archive X ») : après un oui, note le résultat final dans `About.md`, mets l'état à « terminé », jette les brouillons, garde les livrables et déplace le dossier dans `archives/` sans le modifier. Corrige les chemins qui y menaient, puis sauvegarde.
- **Un nouveau projet** passe par `nouveau-projet`.
