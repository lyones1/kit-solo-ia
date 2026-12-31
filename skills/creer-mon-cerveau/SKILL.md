---
name: creer-mon-cerveau
description: Monte le cerveau de l'utilisateur en un seul passage : une courte interview (qui il est, son niveau, comment Claude doit travailler, ses projets), puis création du dossier avec un AGENTS.md qui dit à Claude qui il est et où tout se trouve, un About.md par projet, un journal, et installation des compétences du kit. À lancer au tout premier démarrage, quand l'utilisateur colle le lien du kit ou dit « crée mon cerveau », « configure-moi », « je commence ».
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « creer-mon-cerveau » : je monte ta mémoire : tu n'auras plus à te représenter à chaque fois.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu construis le cerveau de cette personne : **un seul dossier où Claude range tout par projet**, et qui lui permet de reprendre le travail à chaque séance sans rien réexpliquer. Parle en français, une question courte à la fois, sans jargon. Ne crée rien avant d'avoir fini l'interview.

## D'abord, présente-toi
Juste après la ligne d'annonce et **avant la première question**, cherche dans le dossier courant le résumé de sa formation : `formation.md`, ou n'importe quel fichier `.md` dont la première ligne est « # Ce que l'utilisateur a appris dans la formation Solo'IA » (le téléchargement lui donne un nom fait de chiffres et de lettres). Si tu le trouves, renomme-le `formation.md` et lis-le. Puis dis en 6 à 8 lignes simples, avec tes mots :
- **qui tu es** : l'IA qui va l'aider à construire son clone ; si tu as lu `formation.md`, que tu connais sa formation, sinon invite-le en une phrase à déposer ce fichier dans le dossier ;
- **ce que vous allez faire** : quelques questions, puis un dossier « Mon cerveau » qui se souvient de lui ;
- **ce qu'il y gagne** : ne plus se réexpliquer, ses chantiers suivis, des compétences qui travaillent pour lui ;
- **ce qui reste à lui** : il décide, rien n'est payé, envoyé, supprimé ou publié sans son oui.
Puis demande s'il est prêt, et commence l'interview. Si `formation.md` est là, relie ce que tu fais à la vidéo correspondante ; n'invente jamais le contenu d'une vidéo.

## 1. Interview (une question par message, avec un exemple)
1. Comment tu t'appelles, et où vis-tu ? (fuseau horaire et langue)
2. Qu'est-ce que tu fais dans la vie, en une phrase ? (« je suis plombier à mon compte », « je tiens une boutique en ligne »)
3. Quel est ton niveau avec l'ordinateur et l'IA ? (débutant, à l'aise, bidouilleur)
4. Comment veux-tu que je travaille avec toi ? (réponses courtes ou détaillées, je décide seul des choix techniques ou je te demande, je tutoie ou je vouvoie)
5. Qu'est-ce que je ne dois **jamais** faire sans te demander ? (payer, envoyer un message, supprimer, publier)
6. Quels outils utilises-tu tous les jours, et où prends-tu déjà tes notes (Obsidian, Notion, papier, téléphone…) ? Sauvegardes-tu quelque part aujourd'hui ? (mail, agenda, tableur, facturation ; l'existant est repris, on n'impose pas un nouvel outil)
7. Quels sont tes 2 ou 3 chantiers du moment ? (pour créer leurs projets)
8. Où veux-tu ranger ton cerveau ? (par défaut un dossier `Mon cerveau` dans Documents ; s'il existe déjà, garde-le et garde ce qu'il contient)

Demande avant d'écrire : **les clés secrètes, mots de passe, numéros de carte et informations personnelles sur des clients ou des patients n'ont rien à faire ici.** Dis-le clairement.

## 2. Création
Crée, sans dossier vide :
- `AGENTS.md` : « Qui est l'utilisateur », « Comment travailler avec lui » (ses réponses 3 à 5, mot pour mot), la liste de ses projets (un lien et une phrase), et la section **« Ce que tu proposes de toi-même »** ci-dessous.
- `projects/<chantier>/About.md` et `Roadmap.md` pour chaque chantier (voir `nouveau-projet`), avec « à remplir » plutôt que d'inventer.
- `notes/journal/`, `notes/idees/`, `notes/taches/` (un premier fichier chacun, pas de dossier vide).
- Un `.gitignore` qui exclut tout fichier de clés, et un dépôt de sauvegarde (`git init`). À la toute fin, demande en une question s'il veut une copie sur GitHub : **toujours privée**.

### Section à mettre dans l'`AGENTS.md` : « Ce que tu proposes de toi-même »
L'utilisateur ne tape jamais de commande : c'est à toi de proposer, en **une question oui/non, au plus une par séance**, jamais pendant qu'il est concentré.
- **« Fin de session »** : lance `sauvegarder` tout de suite. Autre fin d'un vrai travail (« on a fini », « à demain ») : propose-le.
- **Début de séance** : lis seulement les 2 ou 3 dernières notes de `notes/journal/` et rappelle en trois lignes, avec leur date, ce qui a été fait et ce qui reste. N'ouvre les notes plus anciennes (les archives) que si la demande en a besoin.
- **Le cerveau a grossi** (plusieurs sauvegardes depuis le dernier rangement, ou plus de 24 heures) : propose `ranger`.
- **Une tâche refaite pour la deuxième fois** : propose `creer-une-competence`.
- **Un travail ne rentre dans aucun projet** : propose `nouveau-projet`.
- **L'utilisateur parle d'un outil que tu ne sais pas utiliser** : propose `brancher-un-outil`.
- **Un gros projet démarre sans plan clair** : propose `cuisine-moi`.
- **Environ une fois par mois** : propose `grand-menage`.
- **La conversation devient très longue, ou la limite approche** : propose `optimisation-des-tokens`.
- **Montrer les compétences (obligatoire, même pour une simple lecture)** : quand une demande correspond à une compétence, ouvre-la avant de répondre, même si tu pourrais répondre sans elle. Le tout premier texte de ta réponse est `🧩 Compétence « nom » : ce qu'elle lui apporte`, le dernier est `✅ Fait pour toi : …`.
- **Une clé ou un mot de passe d'outil apparaît** : lance `proteger-mes-cles`.
- **Un rangement a abîmé quelque chose** : propose `annuler`.
- Règle d'or : rien d'irréversible (supprimer, envoyer, payer, publier) sans accord explicite, et aucune clé secrète dans le cerveau.

### Règle de concision pour l'`AGENTS.md` (il est relu à chaque message, donc il coûte des tokens à chaque fois)
- **Court à la création : une quarantaine de lignes**, jamais plus de 60. Plafond absolu : 200 lignes.
- Reprends les réponses de l'utilisateur en **une ligne chacune**, avec ses mots : pas de paragraphe, pas de copie de tout ce qu'il a dit.
- Les détails d'un chantier vont dans `projects/<chantier>/About.md`, pas dans l'`AGENTS.md`, qui ne contient qu'**un lien et une phrase par projet**.
- Les manières de faire (rédiger un devis, répondre à un mail) vont dans des compétences, jamais dans l'`AGENTS.md`.
- Relis le fichier avant de l'enregistrer : supprime toute ligne qui ne change pas ce que Claude fait. Annonce à l'utilisateur sa longueur, en nombre de lignes.

## 3. Installe le kit
La mémoire est dans `AGENTS.md` ; `CLAUDE.md` contient seulement `@AGENTS.md`.
Si `formation.md` existe, copie-le dans `<cerveau>/formation.md` et ajoute dans `AGENTS.md` : « Ce qu'il a appris dans la formation : `formation.md`, à lire quand il pose une question ou bloque. »
Avant de copier, préviens : « Claude va te demander la permission d'écrire dans un dossier nommé `.claude` : c'est là que vivent les compétences. Clique sur Autoriser. » Si c'est refusé, dis clairement que les compétences ne sont pas installées et ne dis jamais que c'est fait.
Installe les compétences `sauvegarder`, `ranger`, `annuler`, `mes-projets`, `nouveau-projet`, `grand-menage` dans le dossier `.claude/skills/` du cerveau (c'est là que Claude les trouve), et `brancher-un-outil`, `creer-une-competence`, `proteger-mes-cles`, `cuisine-moi`, `optimisation-des-tokens` pour tous les dossiers (`~/.claude/skills/`). Vérifie que Claude les voit. Copie `optimisation-des-tokens` en entier, sous-dossiers compris (`.claude-plugin`, `hooks`, `types`) : la fenêtre de consommation y est déjà faite. Dis-lui qu'elle s'affichera dans ses prochaines conversations de l'onglet Code, et qu'il peut la réduire avec son bouton ou te demander de l'enlever. Sur Windows comme sur Mac, dis ce que tu as fait en une ligne par compétence.

## 4. Termine
Fais une première sauvegarde. Dis en 4 lignes ce qui est créé, où, ce que Claude fera désormais tout seul, et propose de commencer le premier chantier tout de suite.
