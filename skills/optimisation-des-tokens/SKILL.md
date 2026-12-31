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
Le dossier de Claude est `$CLAUDE_CONFIG_DIR` s'il existe, sinon `~/.claude`. La fenêtre vit dans `<dossier de Claude>/mods/fenetre-tokens`.

**Déjà installée** (le dossier existe et les réglages le chargent, ou un autre mod affiche déjà la consommation) : dis-le et arrête-toi, n'en ajoute pas une deuxième. Si l'élève ne la voit pas, relance les contrôles de l'étape 3 et répare.

**Pas installée :** demande une seule fois « J'installe la fenêtre qui montre ta consommation en direct ? Je crée un petit module sur ton ordinateur et j'ajoute une ligne aux réglages de Claude. Rien n'est envoyé sur Internet. » Si l'élève a déjà demandé l'installation ou déjà dit oui, ne redemande pas. Puis fais tout :
1. Charge la compétence `plugin-authoring`, fournie avec Claude Code. Si elle n'existe pas, fais mettre Claude Code à jour et arrête-toi là.
2. Crée le mod `fenetre-tokens`, affiché au-dessus de la zone de message, dans l'application (onglet Code) et le terminal :
   - Trois jauges côte à côte. **Conversation** : tokens sur un repère de 200 000 (« 140k / 200k »). **5 heures** et **Semaine** : pourcentage utilisé et temps restant (« repart dans 3 h 48 », « repart dans 4 j 21 h »).
   - Barres vertes sous 45 %, jaunes de 45 à 79 %, rouges à partir de 80 %. Conversation : verte sous 160k, jaune ensuite, rouge à partir de 200k avec « Plus de 200k : dis passation ».
   - En dessous : « Coût estimé : environ 1,29 € » (1 euro = 1,0677 dollar) et un bouton « Réduire » ou « Agrandir ». Réduite, la fenêtre garde les trois chiffres et l'alerte.
   - Uniquement les vrais chiffres de Claude Code, remis à jour à chaque mesure et toutes les 30 secondes. Un chiffre absent s'écrit « pas encore disponible ». Aucun accès à Internet, aux fichiers ou aux messages.
   - Un test : données complètes, données absentes, plus de 200k, bouton, application et terminal.
3. Lance `claude plugin validate` et `claude plugin test` sur le dossier (si `claude` est introuvable, utilise le programme indiqué par `CLAUDE_CODE_EXECPATH`). Corrige jusqu'à ce que tout passe.
4. Copie `settings.json` en `settings.json.avant-fenetre`, puis ajoute le chemin complet du mod à `env.CLAUDE_CODE_PLUGIN_DIRS`, avec des `/`. S'il y a déjà un chemin, garde-le et sépare-les par `;` sur Windows, `:` sur Mac et Linux. Ne change rien d'autre et vérifie que le fichier reste valide.
5. Dis à l'élève de quitter et rouvrir Claude, d'ouvrir une nouvelle conversation dans l'onglet Code et d'envoyer un message. Les limites 5 heures et semaine demandent un abonnement et arrivent après la première réponse.

Ne dis jamais que la fenêtre est installée si une étape a échoué : dis laquelle.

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
