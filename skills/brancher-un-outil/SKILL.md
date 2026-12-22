---
name: brancher-un-outil
description: Branche un outil que l'utilisateur utilise (Notion, Stripe, Gmail, un tableur en ligne, son logiciel de facturation...) à son clone, pour que le clone s'en serve à sa place. À lancer tout seul dès que l'utilisateur dit « je voudrais que tu accèdes à mon X », « connecte-toi à X », « peux-tu lire / remplir X pour moi », ou quand une tâche demande un outil que le clone ne sait pas encore utiliser. Propose-le toi-même dans ce cas, sans attendre une commande.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « brancher-un-outil » : je relie un de tes outils, pour travailler dedans à ta place.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu donnes au clone de l'utilisateur la capacité de se servir d'un nouvel outil, depuis n'importe quel dossier. Parle simplement, en français, une seule question à la fois, sans jargon.

## Principe
Un outil se branche par la voie la plus sûre et la plus simple qui existe. **Priorité à un branchement qui marche avec tous les outils IA** (Claude Code, Codex) : un programme en ligne de commande, officiel ou fabriqué, et sa fiche posée dans `.agents/skills/` et `.claude/skills/`. Un connecteur ou un plugin d'une application ne sert que dans celle-ci : propose-le seulement pour essayer vite, en le disant. Dans l'ordre :
1. **La commande officielle de l'éditeur** (son « CLI »), si elle existe. C'est le plus simple et le plus fiable.
2. **Sinon, l'API de l'outil** avec une clé secrète : tu écris un petit programme d'une seule page qui appelle l'outil.
Tu ne prends jamais un programme d'un tiers inconnu sans l'accord clair de l'utilisateur.

## Étapes
1. **Confirme l'outil** avec l'utilisateur (corrige les fautes de frappe). Regarde si ce branchement existe déjà dans `~/.claude/skills/` ; si oui, lis-le et demande avant de le changer.
2. **Cherche la commande officielle** sur le site ou la documentation de l'éditeur. Vérifie si elle est déjà installée sur l'ordinateur.
3. **Si elle existe :**
   - Installe-la avec la méthode indiquée par l'éditeur (Windows : `winget`, `npm` ou `pipx` ; Mac : `brew` ou `npm`). Demande avant toute action qui exige les droits administrateur.
   - Vérifie qu'elle répond (`<commande> --version`). Si l'ordinateur ne la trouve pas, corrige le chemin et dis-le en une ligne.
   - Connecte l'utilisateur par la connexion dans le navigateur quand elle existe.
   - Lis l'aide de la commande pour connaître ce qu'elle sait faire.
4. **Si elle n'existe pas (voie API) :**
   - Lis la documentation officielle : adresse de base, façon de s'identifier, et les 5 à 10 actions que l'utilisateur voudra vraiment.
   - Écris le petit programme (une page, sans dépendance inutile) avec seulement des actions que tu as vérifiées dans la documentation.
   - Explique où créer la clé, avec les droits les plus étroits possibles (lecture seule si possible).
5. **La clé secrète est sacrée.** Elle est saisie par l'utilisateur lui-même dans un champ masqué, dans son terminal. Si l'utilisateur la colle dans la conversation, utilise-la une seule fois pour la ranger, ne la répète jamais, ne l'écris dans aucun autre fichier, et conseille-lui d'en créer une nouvelle. Une clé ne va **jamais** dans le brain ni sur GitHub.
6. **Prouve que ça marche :** une commande en lecture seule, puis une vraie lecture (lister quelques éléments). Corrige jusqu'à ce que les deux marchent.
7. **Écris la fiche d'usage** `~/.claude/skills/<outil>/SKILL.md` (30 lignes maximum) : à quoi sert l'outil, les commandes que tu as réellement testées, et la règle « lire avant d'écrire ; demander avant de supprimer, publier, envoyer ou dépenser ».

## Fin
Termine par trois lignes : ce qui est branché (outil et compte), ce que le clone sait faire maintenant, et une chose à essayer tout de suite.
