# Ligne d'état « consommation » pour Claude Code (Windows, PowerShell).
# Lit le JSON que Claude Code envoie, affiche : conversation, coût, jauge 5 h, jauge semaine.
# Tout reste sur l'ordinateur : aucune connexion à Internet.
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$raw = [Console]::In.ReadToEnd()
try { $d = $raw | ConvertFrom-Json } catch { exit 0 }

$e = [char]27
$vert = "$e[38;2;63;191;110m"; $orange = "$e[38;2;255;210;63m"; $rouge = "$e[38;2;255;92;92m"; $gris = "$e[90m"; $fin = "$e[0m"
$sep = " $gris|$fin "
$parts = @()

# Une vraie barre pleine : la part utilisée en couleur, le reste en bleu nuit
$fond = "$e[38;2;58;68;110m"
function Barre($p, $couleur) {
  $l = 12
  $n = [int][math]::Max(0, [math]::Min($l, [math]::Round($p * $l / 100)))
  if ($p -gt 0 -and $n -eq 0) { $n = 1 }
  return ("{0}{1}{2}{3}{4}" -f $couleur, ('━' * $n), $fond, ('━' * ($l - $n)), $fin)
}

# Conversation : comptée sur le repère du cours (200 000 tokens), pas sur le maximum de Claude
$repere = 200000
$cw = $d.context_window
if ($cw -and $null -ne $cw.total_input_tokens) {
  $used = [double]($cw.total_input_tokens)
  $pct = 100 * $used / $repere
  $c = if ($used -ge $repere) { $rouge } elseif ([math]::Round($pct) -ge 80) { $orange } else { $vert }
  $parts += ("Conversation {0} {1}{2}k / {3}k{4}" -f (Barre $pct $c), $c, [math]::Round($used / 1000), ($repere / 1000), $fin)
}

# Jauges : vert sous 45 %, jaune de 45 à 79 %, rouge à partir de 80 %
function Jauge($nom, $w, $dureeS) {
  if (-not $w -or $null -eq $w.used_percentage) { return $null }
  $u = [double]$w.used_percentage
  $reste = [double]$w.resets_at - [double][DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
  if ($reste -lt 0) { $reste = 0 }
  $c = if ([math]::Round($u) -ge 80) { $rouge } elseif ([math]::Round($u) -ge 45) { $orange } else { $vert }
  $h = $reste / 3600
  $t = if ($h -ge 24) { '{0:N0}j' -f ($h / 24) } elseif ($h -ge 1) { '{0:N0}h' -f $h } else { '{0:N0}min' -f ($reste / 60) }
  return ("{0} {1} {2}{3:N0} %{4} {5}{6}{4}" -f $nom, (Barre $u $c), $c, $u, $fin, $gris, $t)
}
$rl = $d.rate_limits
if ($rl) {
  $j5 = Jauge "5 heures" $rl.five_hour (5 * 3600)
  $js = Jauge "Semaine" $rl.seven_day (7 * 86400)
  if ($j5) { $parts += $j5 }
  if ($js) { $parts += $js }
}

# Coût estimé de la conversation, en euros (Claude le donne en dollars, on le convertit)
# Taux fixe (Banque centrale européenne, 28/12/2026) : 1 euro = 1,0677 dollar. À changer ici si besoin.
$dollarsParEuro = 1.0677
if ($d.cost -and $null -ne $d.cost.total_cost_usd) {
  $usd = [double]$d.cost.total_cost_usd
  $parts += ('Coût estimé : environ {0:N2} €' -f ($usd / $dollarsParEuro))
}

# Alerte : au-delà de 200 000 tokens, il est temps de passer le relais (en premier, pour rester visible sur un petit écran)
if ($cw -and [double]($cw.total_input_tokens) -ge $repere) {
  $parts = @("{0}Plus de 200k : dis « passation »{1}" -f $rouge, $fin) + $parts
}

if ($parts.Count -gt 0) { [Console]::Out.Write(($parts -join $sep)) }
