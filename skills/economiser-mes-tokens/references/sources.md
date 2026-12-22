# Sources de `economiser-mes-tokens`

Règle du kit : on part de sources officielles qui ont fait leurs preuves, on vérifie ce qu'elles disent, puis on **réécrit avec nos mots** (inspiration, pas copie). Aucun texte n'est repris tel quel ; les liens sont donnés pour vérification. Lu le 2026-12-21.

## Anthropic (Claude Code)
- « Manage costs effectively » : https://code.claude.com/docs/en/costs
  - Chaque requête renvoie toute la conversation ; les sessions longues coûtent donc plus par message.
  - Repartir à neuf entre des tâches sans rapport ; compacter en disant ce qu'il faut garder.
  - Choisir un modèle plus léger pour les tâches simples ; baisser l'effort de réflexion (la réflexion est facturée comme de l'écriture).
  - Garder le fichier d'accueil court (exemple donné : moins de 200 lignes) ; mettre les manières de faire dans des compétences qui ne se chargent qu'à l'appel.
  - Déléguer le travail bruyant à des assistants secondaires qui ne rendent qu'un résumé ; préférer des demandes précises à des demandes vagues.
- « Maximizing the value of your Claude Code sessions » : https://claude.com/blog/maximizing-the-value-of-your-claude-code-sessions (repartir à neuf entre les tâches).

## OpenAI
- « Latency optimization » : https://developers.openai.com/api/docs/guides/latency-optimization
  - Générer des tokens est en général l'étape la plus lente ; réduire la sortie réduit l'attente (règle empirique : moitié moins de tokens, environ moitié moins de temps).
  - Un plafond de sortie trop bas peut laisser une réponse incomplète ; baisser l'effort de raisonnement pour les tâches routinières, en comparant la qualité.
- « Cost optimization » : https://developers.openai.com/api/docs/guides/cost-optimization (moins de tokens et de requêtes = plus rapide).
- « Controlling the length of OpenAI model responses » : https://help.openai.com/en/articles/5072518-controlling-the-length-of-openai-model-responses (demander la longueur voulue, avec des exemples).

## Non repris
Des articles tiers (blogs de développeurs) donnent des astuces en plus ; elles ne sont pas utilisées tant qu'elles ne sont pas confirmées par la documentation officielle.
