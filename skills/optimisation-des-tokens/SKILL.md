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
La fenêtre est **déjà faite** : elle est livrée dans le dossier de cette compétence et Claude la charge au début de chaque conversation. Ne la fabrique pas, ne la réécris pas, ne touche pas aux réglages pour l'activer. L'élève n'ouvre et ne modifie aucun fichier.

**Où tu tournes, avant toute question.** Si `CLAUDE_CODE_REMOTE` vaut `true` ou si tu es dans un fil de projet, va à « Pas sur l'ordinateur ».

**Sur l'ordinateur :** le dossier de Claude est `$CLAUDE_CONFIG_DIR` s'il existe, sinon `~/.claude`.
1. **Installer ou mettre à jour**, avec une seule commande, sans rien demander si l'élève a déjà demandé la fenêtre.

   Bash (Mac, Linux, Git Bash) :
   ```bash
   mkdir -p "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills" && cd "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills" && curl -fsSL https://codeload.github.com/lyones1/kit-solo-ia/tar.gz/refs/heads/main -o kit-solo-ia.tgz && tar -xzf kit-solo-ia.tgz --strip-components=2 kit-solo-ia-main/skills/optimisation-des-tokens && rm kit-solo-ia.tgz && ls optimisation-des-tokens/hooks/register.tsx
   ```
   PowerShell (Windows) :
   ```powershell
   $c = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { "$HOME\.claude" }; New-Item -ItemType Directory -Force "$c\skills" | Out-Null; Set-Location "$c\skills"; curl.exe -fsSL https://codeload.github.com/lyones1/kit-solo-ia/tar.gz/refs/heads/main -o kit-solo-ia.tgz; tar.exe -xzf kit-solo-ia.tgz --strip-components=2 kit-solo-ia-main/skills/optimisation-des-tokens; Remove-Item kit-solo-ia.tgz; Test-Path optimisation-des-tokens\hooks\register.tsx
   ```
2. **Ancienne fenêtre :** si `settings.json` du dossier de Claude contient un chemin `fenetre-tokens` dans `env.CLAUDE_CODE_PLUGIN_DIRS`, elle cacherait la nouvelle. Copie le fichier en `settings.json.avant-fenetre`, puis retire ce seul chemin. Garde les autres.
3. **Contrôle :** `optimisation-des-tokens/.claude-plugin/plugin.json` et `optimisation-des-tokens/hooks/register.tsx` existent. Sinon, dis quelle étape a échoué, jamais que c'est installé. Lis aussi la version de Claude (`claude --version`, ou le programme de `CLAUDE_CODE_EXECPATH`) : avant 2.1.287, préviens que la fenêtre ne s'affichera qu'après une mise à jour depuis claude.ai/download.
4. **Écris la ligne « Fait pour toi », puis termine par ce seul geste, en tout dernier :** « C'est installé. Ouvre une nouvelle conversation dans l'onglet Code, avec le réglage **Local**, et envoie "bonjour" : la fenêtre s'affiche au-dessus de la zone de message. »

### Pas sur l'ordinateur
D'ici, tu ne peux pas l'installer : elle va sur l'ordinateur, et son affichage dans les fils de projet n'est pas garanti. N'écris aucun fichier et ne demande aucun accès à un dossier. Dis-le en une phrase, puis donne ce seul geste :

« Dans l'application Claude sur ton ordinateur, ouvre l'onglet Code et commence une nouvelle conversation. Choisis **Local**, puis un dossier de projet. Si tu n'en as pas, crée un dossier « Mon cerveau » dans Documents (pas ton dossier personnel ni le disque C:). Colle ce message là-bas : »

```text
Installe la fenêtre de consommation de https://github.com/lyones1/kit-solo-ia
```

Arrête-toi là, sans la ligne « Fait pour toi ».

### Si l'élève ne la voit pas
Un seul geste à la fois, dans cet ordre, en attendant sa réponse :
1. Conversation **Local** de l'onglet Code, ouverte **après** l'installation, avec au moins un message envoyé. Les 5 heures et la semaine demandent un abonnement.
2. Quitter vraiment Claude, puis le rouvrir. Windows : clic droit sur l'icône Claude près de l'horloge (au besoin derrière la petite flèche ^), puis Quitter. Mac : Cmd + Q.
3. Claude trop ancien (avant 2.1.287) : installer la dernière version depuis claude.ai/download.
4. Toujours rien : demande une capture, refais les étapes 1 à 3 de l'installation et lance `claude plugin list` pour lire l'erreur.

### Lire la fenêtre
- **Conversation :** jaune à la moitié du repère, rouge au repère : 400 000 tokens, ou la taille du modèle si elle est plus petite.
- **Rythme négatif :** il consomme plus vite que le temps ne passe et sera bloqué avant la remise à zéro. **Positif :** il a de la marge.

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
