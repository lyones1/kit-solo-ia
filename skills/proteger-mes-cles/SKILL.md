---
name: proteger-mes-cles
description: Range les clés secrètes et les mots de passe d'outils hors du cerveau et hors de GitHub, vérifie qu'aucune clé ne traîne, et guide quand une clé a fuité. À lancer tout seul quand l'utilisateur parle d'une clé d'API, d'un jeton ou d'un mot de passe, colle une clé dans la conversation, ou dit « où je mets ma clé », « j'ai montré ma clé », « vérifie mes clés ».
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
3. Dis à l'utilisateur de l'ouvrir (Bloc-notes ou TextEdit), de coller la clé après le `=`, d'enregistrer.
4. Conseille les droits les plus étroits (lecture seule), une clé par outil, et un plafond de dépense si l'outil le propose.
5. Vérifie que ça marche par une lecture seule, sans afficher la clé.

## Vérifier
Cherche dans les fichiers du cerveau et dans l'historique des sauvegardes ce qui ressemble à une clé (longues suites commençant par `sk_`, `rk_`, `ghp_`, `AIza`, `xox`, ou les mots « password », « secret », « token » suivis d'une valeur). Rapporte le fichier et la ligne, jamais la valeur. Confirme que `.env` n'est pas sauvegardé.

## Une clé a fuité
Une clé collée dans une conversation, montrée à l'écran, envoyée ou publiée est considérée comme fuitée. Guide dans cet ordre : supprimer la clé chez l'outil, en créer une neuve, la ranger, regarder les factures et l'activité. Effacer le message ou le fichier ne suffit pas.

## Fin
Trois lignes au plus : ce qui est protégé, ce qui reste à faire par l'utilisateur.
