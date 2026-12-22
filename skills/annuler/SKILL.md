---
name: annuler
description: Revient à un point de sauvegarde précédent du cerveau quand une modification a mal tourné (un rangement raté, une mauvaise édition, un fichier perdu). Montre les derniers points en mots simples, explique ce qui changerait, et ne revient en arrière qu'après un oui. À lancer dès que l'utilisateur dit « annule », « reviens en arrière », « reviens à hier », « j'ai perdu un fichier », « la dernière modification est une catastrophe » ; propose-le toi-même si tu viens de constater qu'un rangement a abîmé quelque chose.
---

## Toujours annoncer
L'utilisateur doit voir ce que tu fais pour lui.
- **Obligatoire, même pour une simple lecture ou quand il n'y a rien à faire.** Le tout premier texte de ta réponse, avant toute action et avant toute phrase, est exactement : `🧩 Compétence « annuler » : je retrouve un état d'avant, tu ne perds pas ton travail.`
- **Dernière ligne**, une fois fini : `✅ Fait pour toi : …` avec ce qui a réellement changé, en une phrase (ou « rien changé » si c'est le cas).

Chaque sauvegarde du cerveau est un point de retour (l'historique est tenu par `git`, mais ne prononce jamais ce mot devant l'utilisateur : dis « point de sauvegarde » et « retour en arrière »). Ce skill ramène le cerveau à l'un de ces points, sans rien effacer de l'historique. Parle en français simple.

## Étapes
1. **Regarde d'abord.** Vérifie s'il y a des fichiers modifiés non sauvegardés. Ils ne sont dans aucun point de retour : prévenus, propose de les sauvegarder avant, et attends le oui. Ne les jette jamais.
2. **Montre les derniers points** (les 8 derniers) en français : date, heure, et ce qu'ils disent en mots simples (« rangement automatique du 15/12 », « sauvegarde de la séance d'hier »). Pose une seule question : « Quel point ? Ou juste annuler le dernier ? » (par défaut : le dernier).
3. **Explique ce qui change** : quels fichiers reviennent à un état antérieur, lesquels disparaissent parce qu'ils ont été créés après. Rappelle que l'historique reste : le retour est lui-même un point, donc on peut annuler l'annulation.
4. **Demande un oui clair** à ce que tu viens de lister. Sans oui, ne fais rien.
5. **Reviens en arrière sans rien détruire** : crée un nouveau point qui défait les changements (jamais de remise à zéro brutale, jamais d'envoi forcé). Si cela se heurte à un conflit, arrête-toi, annule l'opération et dis qu'il faut regarder à la main : ne change rien.
6. **Vérifie et dis-le en 3 lignes** : ce qui est revenu, que l'historique est gardé, et qu'on peut défaire ce retour. N'envoie la copie sur GitHub qu'après un oui.
