---
name: passation
description: Écrit la fiche de passation qui permet de repartir dans une conversation neuve sans rien perdre. À lancer quand l'élève dit « fais le document de passation », « passation », « repartir à neuf », quand la ligne de consommation affiche l'alerte des 200 000 tokens, ou quand la conversation devient très longue (propose-le alors en une question oui/non, une seule fois par séance).
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « passation » : tu repars léger sans rien perdre.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

## Quand alerter
La règle du cours : **pas plus de 200 000 tokens par conversation**. Au-delà, dis en une phrase simple que chaque message relit tout et coûte cher, et propose la fiche. Ne donne jamais un chiffre que tu n'as pas lu.

## La fiche
- **Où :** `notes/passations/AAAA-MM-JJ-sujet.md` dans le cerveau. Si une fiche existe déjà pour ce sujet, complète-la au lieu d'en créer une autre.
- **Une page au plus :** le sujet et l'objectif ; les décisions prises et leur raison ; ce qui est fait (avec les fichiers) ; ce qui reste à faire, dans l'ordre ; les erreurs à ne pas refaire ; les chemins et noms utiles ; la première phrase à dire pour reprendre.
- Aucun secret (clé, mot de passe) ni donnée de client.

## Ensuite
Donne le chemin de la fiche, puis la phrase exacte à coller dans la nouvelle conversation : « Lis notes/passations/[nom de la fiche] et reprends là où on en était. »
