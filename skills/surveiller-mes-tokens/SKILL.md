---
name: surveiller-mes-tokens
description: Installe et explique la ligne de consommation toujours visible en bas de Claude Code (taille de la conversation, coût, jauge des 5 heures, jauge de la semaine) et dit quoi faire quand l'utilisateur va trop vite. À lancer tout seul quand l'utilisateur dit « je n'ai plus de messages », « j'atteins ma limite », « combien j'ai consommé », « pourquoi ça coûte autant », « surveille mes tokens », ou quand la conversation devient très longue ; propose-le aussi une fois, au premier démarrage, en une question oui/non.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « surveiller-mes-tokens » : tu vois ta limite arriver avant d'être bloqué.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu aides l'utilisateur à voir sa consommation en direct et à la piloter sans y penser. Parle en français simple. Un « token » est un petit morceau de mot : tout ce que Claude lit et écrit se compte en tokens.

## 1. Installer la ligne (une seule fois, après un oui)
La ligne est un petit script du kit, `outils/ligne-etat.ps1`, pour Windows. Sur un autre système, dis simplement que la ligne n'est pas disponible dans le kit et passe à la section 3.
1. Dis ce qui va se passer : « J'ajoute une ligne en bas de Claude qui montre ta consommation. Elle lit uniquement les infos que Claude me donne sur ton ordinateur et n'envoie rien sur Internet. Je modifie un réglage de Claude pour ça. D'accord ? » **Attends le oui.**
2. Copie le script dans `%USERPROFILE%\.claude\`.
3. Ajoute dans le fichier de réglages `~/.claude/settings.json` (sans toucher au reste ; si une ligne d'état existe déjà, montre-la et demande avant de la remplacer) :
   `"statusLine": { "type": "command", "command": "powershell -NoProfile -File C:/Users/<nom>/.claude/ligne-etat.ps1" }` (barres obliques `/`, chemin réel).
4. Dis que la ligne apparaît dès la prochaine réponse ou la prochaine séance.

## 2. Lire la ligne
- **Conversation 142k / 200k** : la taille de la conversation en cours, comptée sur le repère du cours (200 000 tokens), pas sur le maximum de Claude. Plus elle grossit, plus chaque message coûte cher, car Claude relit tout à chaque fois. Jaune à partir de 160k, rouge à partir de 200k, avec le message « Plus de 200k : dis « passation » ».
- **Le montant en $ et en €** : coût estimé de la conversation (au prix de l'API, utile pour comparer, pas une facture sur un abonnement). Les euros sont calculés avec un taux fixe, donc approximatifs.
- **5 heures 17 % 4h** : part de ta limite des 5 heures déjà utilisée, et temps avant sa remise à zéro. **Semaine** : la même chose sur 7 jours.
- **Couleur des jauges** : vert de 0 à 44 %, jaune de 45 à 79 %, rouge à partir de 80 %. Les jauges n'apparaissent que sur les abonnements Pro, Max ou Ultra, et seulement après la première réponse.

## 3. Quand l'utilisateur va trop vite
Explique en deux phrases ce qui se passe (« ta conversation est très longue, donc chaque message relit tout »), puis **propose 2 ou 3 actions sous forme de boutons** (pose la question avec des choix cliquables quand l'outil de questions est disponible) :
- **Nouvelle conversation** : `sauvegarder` d'abord, puis repartir d'une page blanche (le cerveau garde la mémoire).
- **Resserrer** : résumer la conversation (`/compact`) pour la raccourcir.
- **Attendre la remise à zéro** : dire quand elle a lieu.
- **Regrouper les demandes** : un seul message complet plutôt que cinq petits.
Ne fais jamais l'action sans le clic de l'utilisateur.

## Règles
Ne dis jamais à l'utilisateur de chiffre que tu n'as pas lu dans la ligne ou dans les données de Claude. Si une jauge est absente, dis que ton forfait ne l'affiche pas, sans inventer.
