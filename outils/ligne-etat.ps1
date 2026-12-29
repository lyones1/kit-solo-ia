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

# Conversation : taille actuelle / taille maximale
$cw = $d.context_window
if ($cw -and $cw.context_window_size) {
  $used = [double]($cw.total_input_tokens)
  $max = [double]$cw.context_window_size
  $pct = if ($max -gt 0) { 100 * $used / $max } else { 0 }
  $c = if ([math]::Round($pct) -ge 80) { $rouge } elseif ([math]::Round($pct) -ge 45) { $orange } else { $vert }
  $parts += ("Conv {0}{1}k/{2}k{3}" -f $c, [math]::Round($used / 1000), [math]::Round($max / 1000), $fin)
}

# Coût estimé de la conversation
if ($d.cost -and $null -ne $d.cost.total_cost_usd) {
  $parts += ('{0:N1} $' -f [double]$d.cost.total_cost_usd)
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
  return ("{0} {1}{2:N0} %{3} {4}{5}{3}" -f $nom, $c, $u, $fin, $gris, $t)
}
$rl = $d.rate_limits
if ($rl) {
  $j5 = Jauge "5h" $rl.five_hour (5 * 3600)
  $js = Jauge "Semaine" $rl.seven_day (7 * 86400)
  if ($j5) { $parts += $j5 }
  if ($js) { $parts += $js }
}

# Alerte : au-delà de 200 000 tokens, il est temps de passer le relais
if ($cw -and [double]($cw.total_input_tokens) -ge 200000) {
  $parts += ("{0}Plus de 200k : dis « passation »{1}" -f $rouge, $fin)
}

if ($parts.Count -gt 0) { [Console]::Out.Write(($parts -join $sep)) }
