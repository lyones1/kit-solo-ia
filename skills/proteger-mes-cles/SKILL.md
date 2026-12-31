---
name: proteger-mes-cles
description: Range les clés secrètes et les mots de passe d'outils hors du cerveau et hors de GitHub, vérifie qu'aucune clé ne traîne, et répare les dégâts quand une clé a fuité. À lancer tout seul quand l'utilisateur parle d'une clé d'API, d'un jeton ou d'un mot de passe, colle une clé dans la conversation, ou dit « où je mets ma clé », « j'ai montré ma clé », « vérifie mes clés ».
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « proteger-mes-cles » : tes clés restent hors de la conversation et de GitHub.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Tu protèges les clés de l'utilisateur : une clé, c'est un mot de passe qui peut lui coûter de l'argent. Parle en français simple, une question à la fois.

## Règles qui ne bougent pas
- Ne demande **jamais** une clé dans la conversation, ne la répète jamais, ne l'affiche jamais (au besoin : les 4 derniers caractères seulement).
- L'utilisateur colle lui-même la clé dans le fichier. L'original reste dans son gestionnaire de mots de passe (Bitwarden ou autre).

## Ranger une clé
1. Vérifie que `.gitignore` du cerveau contient `.env` ; ajoute-le sinon, **avant** de créer le fichier.
2. Crée `.env` s'il n'existe pas, avec une ligne `NOM_DE_L_OUTIL_KEY=` vide.
3. Ouvre toi-même le fichier dans le Bloc-notes ou TextEdit. L'utilisateur colle la clé après le `=` et enregistre : c'est son seul geste.
4. Cherche la page officielle où l'outil règle ses clés et ouvre-la, pour que l'utilisateur choisisse les droits les plus étroits et un plafond de dépense s'il existe.
5. Vérifie que ça marche par une lecture seule, sans afficher la clé.

## Vérifier
Cherche dans les fichiers du cerveau et dans l'historique des sauvegardes ce qui ressemble à une clé (longues suites commençant par `sk_`, `rk_`, `ghp_`, `AIza`, `xox`, ou les mots « password », « secret », « token » suivis d'une valeur). Rapporte le fichier et la ligne, jamais la valeur. Après un oui, déplace chaque clé trouvée dans `.env` par un script qui ne l'affiche pas, et remplace-la dans le fichier d'origine par le nom de la variable. Vérifie que `.env` n'est pas sauvegardé, et retire-le des sauvegardes à venir s'il l'est.

## Une clé a fuité
Une clé collée dans une conversation, montrée à l'écran, envoyée ou publiée est considérée comme fuitée. Agis dans cet ordre :
1. Ouvre la page officielle des clés de l'outil : l'utilisateur supprime l'ancienne et en crée une neuve.
2. Range la neuve avec « Ranger une clé » et vérifie qu'elle marche.
3. Cherche l'ancienne dans les fichiers et retire-la partout.
4. Ouvre la page des factures ou de l'activité, pour que l'utilisateur vérifie qu'il n'y a rien d'anormal.

Effacer le message ou le fichier ne suffit pas : tant que l'ancienne clé n'est pas supprimée chez l'outil, dis que ce n'est pas réglé.

## Fin
Trois lignes au plus : ce qui est protégé, ce qui reste à faire par l'utilisateur.
