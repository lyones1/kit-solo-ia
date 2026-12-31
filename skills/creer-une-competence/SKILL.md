---
name: creer-une-competence
description: Transforme un travail que l'utilisateur refait souvent en « compétence » (un skill) que Claude refera tout seul ensuite ; installe, améliore, liste ou retire aussi des compétences. À lancer tout seul dès que l'utilisateur dit « fais-en une compétence », « je refais toujours ça », « installe cette compétence » (avec un lien), « supprime cette compétence », ou qu'une compétence se trompe. Propose-le toi-même quand une même tâche vient d'être faite deux fois.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « creer-une-competence » : tu expliques une fois, je saurai le refaire.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Une compétence est un dossier qui contient un fichier `SKILL.md` : il apprend à Claude une manière de travailler qu'il applique ensuite de lui-même. Parle en français, court, sans jargon (dis « pour tous tes dossiers » ou « seulement dans ton cerveau », jamais « lien symbolique » ni « dépôt »).

## Où vit une compétence
Toujours **une seule source**, jamais deux copies.
- **Pour tous les dossiers** (par défaut) : `~/.claude/skills/<nom>/` (Windows : `%USERPROFILE%\.claude\skills\<nom>\`).
- **Seulement pour le cerveau ou un projet** : `<dossier>/.claude/skills/<nom>/`.


## Créer
1. Demande en un seul message ce qu'elle doit faire et 2 ou 3 phrases que l'utilisateur dirait pour la lancer. Si la conversation vient de faire ce travail, propose la compétence à partir de ce que tu as fait et fais confirmer.
2. Donne-lui un nom en minuscules avec des tirets, **en français**, commençant par un verbe quand elle agit (`ecrire-ma-newsletter`, `verifier-mes-factures`). Si une compétence fait déjà ce travail, améliore celle-là au lieu d'en créer une autre.
3. Écris l'en-tête : `name` et une `description` de 50 à 300 caractères : d'abord ce qu'elle fait, puis les phrases de tous les jours qui la déclenchent. La description est tout ce que Claude voit avant de charger la compétence : c'est elle qui décide quand elle se lance. Pour une action qui envoie, publie ou paie, ajoute la consigne « ne la lance que sur demande explicite ».
4. Écris le corps en prose simple, à l'impératif, dans l'ordre : lire, agir, rendre compte, s'arrêter. Donne le but et le jugement à appliquer, pas des règles rigides ; chaque ligne doit changer ce que Claude fait. Les commandes qui tournent toujours pareil vont dans un sous-dossier `scripts/`, les longs détails dans `references/`.
5. **Vérifie qu'elle fait le travail.** Pour chaque phrase qui la lance, nomme le résultat concret qu'elle laisse : un fichier, un réglage, un message prêt. Si elle ne donne que des conseils ou un mode d'emploi, réécris-la avant de l'installer.
6. **Teste sur un vrai cas** maintenant, ou demande à l'utilisateur de dire une phrase de déclenchement dans une nouvelle séance. Corrige la compétence, pas seulement le résultat.

## Améliorer
Lis-la, trouve la ligne qui a causé le mauvais comportement (ou celle qui manque), change le moins de lignes possible, relance.

## Installer, lister, retirer
- **Installer** depuis un lien GitHub : télécharge le dossier de la compétence, **lis tout son contenu avant de l'installer**, et dis à l'utilisateur ce qu'elle fait. N'installe jamais une compétence dont tu n'as pas lu chaque fichier. Si une compétence du même nom existe déjà, compare les deux et demande.
- **Lister** : montre ce qui est installé, avec une phrase par compétence.
- **Retirer** : confirme les noms en une ligne, puis **déplace** le dossier dans un dossier « retirées » plutôt que de l'effacer, pour qu'une erreur se rattrape.

## Auditer
Pour chaque ligne d'une compétence, demande-toi si l'enlever change le comportement ; supprime ce qui ne sert à rien, les doublons et les règles périmées. Signale celles qui se recouvrent ou que l'utilisateur n'emploie jamais, et n'en retire une qu'après son accord.

## Fin
Dis ce qui a changé (une ligne par compétence), où elle vit, la phrase qui la lance, et pour une compétence créée par l'utilisateur comment la partager : la mettre dans un dépôt GitHub public, après avoir vérifié qu'elle ne contient ni clé secrète ni donnée personnelle.
