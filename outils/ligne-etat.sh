#!/usr/bin/env bash
# Ligne d'état « consommation » pour Claude Code (Mac / Linux). Nécessite jq.
# Lit le JSON envoyé par Claude Code : conversation, coût, jauge 5 h, jauge semaine.
# Tout reste sur l'ordinateur : aucune connexion à Internet.
command -v jq >/dev/null 2>&1 || { printf 'jq manquant'; exit 0; }
d=$(cat)
V=$'\033[32m'; O=$'\033[33m'; R=$'\033[31m'; G=$'\033[90m'; F=$'\033[0m'
out=()

used=$(jq -r '.context_window.total_input_tokens // empty' <<<"$d")
max=$(jq -r '.context_window.context_window_size // empty' <<<"$d")
if [ -n "$used" ] && [ -n "$max" ] && [ "$max" -gt 0 ]; then
  pct=$(( 100 * used / max ))
  c=$V; [ "$pct" -ge 50 ] && c=$O; [ "$pct" -ge 80 ] && c=$R
  out+=("Conv ${c}$(( used / 1000 ))k/$(( max / 1000 ))k${F}")
fi

cout=$(jq -r '.cost.total_cost_usd // empty' <<<"$d")
[ -n "$cout" ] && out+=("$(printf '%.1f $' "$cout")")

jauge() { # nom, chemin json, durée en secondes
  local u r reste ecoule ecart c t now
  u=$(jq -r "$2.used_percentage // empty" <<<"$d"); r=$(jq -r "$2.resets_at // empty" <<<"$d")
  [ -z "$u" ] || [ -z "$r" ] && return
  now=$(date +%s); reste=$(( r - now )); [ "$reste" -lt 0 ] && reste=0
  ecoule=$(( 100 * ($3 - reste) / $3 )); ecart=$(( ${u%.*} - ecoule ))
  c=$V; [ "$ecart" -gt 0 ] && c=$O; [ "$ecart" -gt 15 ] && c=$R
  if [ "$reste" -ge 86400 ]; then t="$(( reste / 86400 ))j"; elif [ "$reste" -ge 3600 ]; then t="$(( reste / 3600 ))h"; else t="$(( reste / 60 ))min"; fi
  out+=("$1 ${c}${u%.*} %${F} ${G}${t}${F}")
}
jauge "5h" '.rate_limits.five_hour' 18000
jauge "Semaine" '.rate_limits.seven_day' 604800

sep=" ${G}|${F} "; res=""
for p in "${out[@]}"; do res="${res:+$res$sep}$p"; done
printf '%s' "$res"
