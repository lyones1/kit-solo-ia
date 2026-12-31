---
name: optimisation-des-tokens
description: Installe dans Claude Code une fenêtre toujours visible qui montre la consommation en direct (conversation, 5 heures, semaine, temps avant remise à zéro), allège ce qui consomme trop et écrit la fiche de passation pour repartir à neuf. À lancer quand l'élève dit « surveille mes tokens », « installe la fenêtre », « combien j'ai consommé », « économise mes tokens », « ça consomme trop », « j'atteins ma limite », « passation », « repartir à neuf », juste après l'installation de cette compétence, ou quand la conversation devient très longue.
---

## Toujours annoncer
- Le tout premier texte de ta réponse est exactement : `🧩 Compétence « optimisation-des-tokens » : tu vois ta consommation en direct et tu vas plus loin avec le même abonnement.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé.

Tu fais le travail, tu ne donnes pas de cours. Chaque demande finit par un résultat concret. Parle en français simple.

- « Surveille mes tokens », « installe la fenêtre », « combien j'ai consommé » : partie 1.
- « Économise mes tokens », « ça consomme trop », « j'atteins ma limite » : partie 2.
- « Passation », « repartir à neuf », conversation très longue : partie 3.

## 1. Installer la fenêtre
**D'abord, vérifie où tu tournes, avant toute question.** Si la variable `CLAUDE_CODE_REMOTE` vaut `true`, si tu es dans un fil de projet de Claude ou si `plugin-authoring` dit que les mods ne marchent pas ici, tu n'es pas sur l'ordinateur de l'élève : va directement à « Dans le nuage ou un fil de projet ». Sinon, continue.

Elle doit s'afficher dans **chaque conversation de l'onglet Code qui tourne sur l'ordinateur (réglage « Local »), ancienne ou nouvelle, dans tous les dossiers**. Le dossier de Claude est `$CLAUDE_CONFIG_DIR` s'il existe, sinon `~/.claude` : c'est le dossier général. La fenêtre vit dans `<dossier de Claude>/mods/fenetre-tokens`, jamais dans `dev-mods` ni dans les réglages d'un projet, même si une autre compétence le propose : elle ne s'afficherait que dans une conversation ou un projet.

L'élève n'ouvre, ne cherche et ne modifie aucun fichier : tu fais tout. S'il reste un geste pour lui, suis « Guider l'élève ».

**Choisis le cas :**
- **Déjà installée, avec le rythme :** dis-le et arrête-toi. Si un autre mod affiche déjà la consommation, n'en ajoute pas un deuxième.
- **Déjà installée, sans le rythme ou avec un ancien repère :** mets-la à jour au même endroit, puis étapes 3 à 5.
- **Invisible, ou visible dans une seule conversation ou un seul projet :** répare sans poser de question. Cherche `fenetre-tokens` dans `<dossier de Claude>/mods`, `<dossier de Claude>/dev-mods` et le `.claude` du projet. Déplace-la au bon endroit, refais les étapes 3 à 5 et retire son chemin des réglages du projet.
- **Pas installée :** demande une seule fois « J'installe la fenêtre qui montre ta consommation en direct ? Je crée un petit module sur ton ordinateur et j'ajoute une ligne aux réglages de Claude. Rien n'est envoyé sur Internet. » S'il a déjà demandé l'installation ou dit oui, ne redemande pas.

**Puis fais tout, dans l'ordre :**
1. Charge la compétence `plugin-authoring`, fournie avec Claude Code. Si elle n'existe pas, Claude est trop ancien : guide la mise à jour et arrête-toi là.
2. Crée le mod `fenetre-tokens`, affiché au-dessus de la zone de message, dans l'application (onglet Code) et le terminal :
   - **Trois jauges côte à côte.** Conversation : tokens sur le repère (« 140k / 400k »). 5 heures et Semaine : pourcentage utilisé et temps restant (« repart dans 3 h 48 », « repart dans 4 j 21 h »).
   - **Repère de la conversation :** 400 000 tokens, ou la taille maximale du modèle si elle est plus petite. Barre verte sous la moitié du repère, jaune ensuite avec « Change de sujet ? Dis passation », rouge au repère avec « Conversation trop longue : dis passation ».
   - **Rythme, sous les jauges 5 heures et Semaine :** temps écoulé en % moins consommation en %. Temps écoulé = (durée − temps restant) ÷ durée, avec une durée de 5 heures ou de 7 jours.
     - Négatif, en rouge : « Rythme −38 % : limite dans environ 44 min ». Temps avant la limite = temps écoulé × (100 − consommé) ÷ consommé.
     - Zéro ou positif, en vert : « Rythme +12 % : tu tiens jusqu'au bout ».
     - Moins de 5 % du temps écoulé : « Rythme : calcul en cours ». Limite atteinte (100 %) : « Limite atteinte ».
     - Exemple à tester : 62 % consommés, repart dans 3 h 48, donc 24 % du temps écoulé, −38 %, limite dans environ 44 min.
   - Barres 5 heures et Semaine : vertes sous 45 %, jaunes de 45 à 79 %, rouges à partir de 80 %.
   - En dessous : « Coût estimé : environ 1,29 € » (1 euro = 1,0677 dollar) et un bouton « Réduire » ou « Agrandir ». Réduite, la fenêtre garde les trois chiffres, les deux rythmes et l'alerte.
   - Uniquement les vrais chiffres de Claude Code, remis à jour à chaque mesure et toutes les 30 secondes. Un chiffre absent s'écrit « pas encore disponible ». Aucun accès à Internet, aux fichiers ou aux messages.
   - Un test : données complètes, données absentes, rythme négatif, positif et trop tôt, limite atteinte, conversation au-dessus du repère, modèle plus petit, bouton, application et terminal.
3. Lance `claude plugin validate` et `claude plugin test` sur le dossier (si `claude` est introuvable, utilise le programme indiqué par `CLAUDE_CODE_EXECPATH`). Corrige jusqu'à ce que tout passe.
4. Dans `<dossier de Claude>/settings.json`, le fichier général, jamais celui d'un projet : copie-le en `settings.json.avant-fenetre`, puis ajoute le chemin complet du mod à `env.CLAUDE_CODE_PLUGIN_DIRS`, avec des `/`. S'il y a déjà un chemin, garde-le et sépare-les par `;` sur Windows, `:` sur Mac et Linux. S'il n'y a pas de fichier, crée-le. Ne change rien d'autre.
5. **Contrôle avant de conclure :** le fichier de réglages est valide, le chemin existe, et aucun réglage de projet ne contient un autre `CLAUDE_CODE_PLUGIN_DIRS`, qui masquerait celui-ci. Puis fais redémarrer Claude.

Ne dis jamais que la fenêtre est installée si une étape a échoué : dis laquelle.

### Dans le nuage ou un fil de projet
La fenêtre ne peut ni s'installer ni s'afficher ici, même une fois installée sur l'ordinateur. N'écris aucun fichier, ne demande pas « J'installe ? », ne demande aucun accès à l'ordinateur ni à un dossier. Dis-le en une phrase, puis donne ce seul geste :

« Dans l'application Claude sur ton ordinateur, ouvre l'onglet Code et commence une nouvelle conversation. Sous la zone de message, choisis **Local**, puis un dossier de projet ordinaire, par exemple un nouveau dossier « Mon cerveau » dans Documents. Pas ton dossier personnel, ni le disque C:, ni le dossier .claude : Claude peut les refuser. Colle ensuite ce message : »

```text
Installe la compétence optimisation-des-tokens de https://github.com/lyones1/kit-solo-ia pour tous mes dossiers, puis installe la fenêtre de consommation. Je suis d'accord.
```

Précise que, dans les fils de projet, ses limites restent visibles dans Paramètres, puis Utilisation. Les parties 2 et 3 marchent ici : propose-les seulement s'il les a demandées. Dernière ligne dans ce cas : `➡️ À faire sur ton ordinateur : …`, jamais « Fait pour toi ».

### Guider l'élève
Donne **un seul geste à la fois**, avec l'endroit exact où cliquer et ce qu'il doit voir ensuite. Attends sa réponse avant le suivant. Jamais de chemin de fichier à ouvrir ni de code à copier.
- **Une autorisation s'affiche :** « Clique sur Autoriser : c'est moi qui range la fenêtre dans le dossier de Claude. »
- **Redémarrer (toujours nécessaire, fermer la fenêtre ne suffit pas) :** Windows, clic droit sur l'icône Claude près de l'horloge (au besoin derrière la petite flèche ^), puis Quitter. Mac, Cmd + Q. Il rouvre ensuite Claude.
- **Vérifier :** « Ouvre l'onglet Code, envoie "bonjour" dans une conversation. Tu vois les trois barres au-dessus de la zone de message ? » Les limites 5 heures et Semaine demandent un abonnement et arrivent après la première réponse. L'onglet de discussion simple, les conversations dans le nuage et les fils de projet ne peuvent pas l'afficher : ce n'est pas une panne, ne répare rien.
- **Claude trop ancien :** fais-lui installer la dernière version depuis claude.ai/download, puis redire « installe la fenêtre ».
- **Toujours rien :** demande une capture d'écran et reprends le cas « Invisible » toi-même.

## 2. Alléger
1. **Tout de suite** : réponds court, ouvre seulement les fichiers utiles, sans sacrifier une vérification.
2. **Mesure ce qui est relu à chaque message** : le nombre de lignes de `AGENTS.md` et `CLAUDE.md`, dans le dossier et dans le dossier de Claude.
3. Au-delà de 200 lignes, ou s'il y a des doublons, prépare la version allégée : les détails vont dans les fichiers des projets, rien n'est perdu. Montre ce qui change et applique après un oui.
4. Si la conversation est longue ou change de sujet, enchaîne avec la partie 3.

Donne le résultat en lignes avant et après, jamais une économie inventée.

## 3. Passer le relais
Écris la fiche tout de suite, sans question :
- **Où :** `notes/passations/AAAA-MM-JJ-sujet.md` dans le cerveau, ou dans le dossier courant s'il n'y a pas de cerveau. Une fiche existe déjà pour ce sujet : complète-la.
- **Une page au plus :** l'objectif, les décisions et leur raison, ce qui est fait avec les fichiers, ce qui reste à faire dans l'ordre, les erreurs à ne pas refaire, la première phrase à dire.
- Aucun secret ni donnée de client.

Donne la phrase exacte à coller dans la nouvelle conversation : « Lis [chemin de la fiche] et reprends là où on en était. »
