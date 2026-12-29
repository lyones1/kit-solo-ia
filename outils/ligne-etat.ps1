# Ligne d'état « consommation » pour Claude Code (Windows, PowerShell).
# Lit le JSON que Claude Code envoie, affiche : conversation, coût, jauge 5 h, jauge semaine.
# Tout reste sur l'ordinateur : aucune connexion à Internet.
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$raw = [Console]::In.ReadToEnd()
try { $d = $raw | ConvertFrom-Json } catch { exit 0 }

$e = [char]27
$vert = "$e[32m"; $orange = "$e[33m"; $rouge = "$e[31m"; $gris = "$e[90m"; $fin = "$e[0m"
$sep = " $gris|$fin "
$parts = @()

# Dix petits carrés : pleins pour la part utilisée, vides pour le reste
function Barre($p, $couleur) {
  $n = [int][math]::Max(0, [math]::Min(10, [math]::Round($p / 10)))
  return ("{0}{1}{2}{3}{4}" -f $couleur, ('■' * $n), $gris, ('□' * (10 - $n)), $fin)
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

# Coût estimé de la conversation
if ($d.cost -and $null -ne $d.cost.total_cost_usd) {
  $parts += ('{0:N1} $' -f [double]$d.cost.total_cost_usd)
}

# Alerte : au-delà de 200 000 tokens, il est temps de passer le relais (en premier, pour rester visible sur un petit écran)
if ($cw -and [double]($cw.total_input_tokens) -ge $repere) {
  $parts = @("{0}Plus de 200k : dis « passation »{1}" -f $rouge, $fin) + $parts
}

if ($parts.Count -gt 0) { [Console]::Out.Write(($parts -join $sep)) }
