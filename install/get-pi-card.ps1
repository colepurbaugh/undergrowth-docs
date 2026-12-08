# Makes a Raspberry Pi card for Undergrowth on a Windows 10 or 11 computer.
# Write Raspberry Pi OS Lite to the card with Etcher first, take the card out
# and put it back in, then paste this line into PowerShell:
#
#   irm https://raw.githubusercontent.com/colepurbaugh/undergrowth-docs/main/install/get-pi-card.ps1 | iex
#
# It finds the card, downloads the newest Undergrowth for the Pi from
# github.com/colepurbaugh/undergrowth-releases with the three files that set up
# a card (prepare-card.ps1, firstboot.sh, undergrowth.txt), and runs
# prepare-card.ps1. That asks for a name and the Wi-Fi, then copies Undergrowth
# onto the card, so the Pi needs no internet. The download is kept in
# %LOCALAPPDATA%\Undergrowth\pi-card, so the next card of the same version
# downloads nothing.

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'   # Invoke-WebRequest is far slower drawing its bar
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
$repo = 'colepurbaugh/undergrowth-releases'
$folder = Join-Path $env:LOCALAPPDATA 'Undergrowth\pi-card'

function Step($text) { Write-Host "`n== $text" -ForegroundColor Green }
function Fail($text) { Write-Host "`n$text" -ForegroundColor Red; return }
# Whether the bundle at $path is whole, as the release says. Its signature sits
# in the gzip header's extra field; the SHA-256 it signs is of the file without
# that field (the plain 10-byte header, then everything after the field).
function Test-Bundle([string]$path, [long]$size, [string]$sha, [long]$bytes) {
  if (-not (Test-Path $path) -or (Get-Item $path).Length -ne $size) { return $false }
  $file = [IO.File]::OpenRead($path)
  try {
    $head = New-Object byte[] 12
    if ($file.Read($head, 0, 12) -ne 12 -or $head[0] -ne 0x1f -or $head[1] -ne 0x8b -or $head[3] -ne 4) { return $false }
    $file.Position = 12 + [BitConverter]::ToUInt16($head, 10)
    $head[3] = 0
    $hash = [Security.Cryptography.SHA256]::Create()
    [void]$hash.TransformBlock($head, 0, 10, $null, 0)
    $total = 10
    $buffer = New-Object byte[] 1MB
    while (($n = $file.Read($buffer, 0, $buffer.Length)) -gt 0) { [void]$hash.TransformBlock($buffer, 0, $n, $null, 0); $total += $n }
    [void]$hash.TransformFinalBlock($buffer, 0, 0)
    return $total -eq $bytes -and (-join ($hash.Hash | ForEach-Object { $_.ToString('x2') })) -eq $sha
  } finally { $file.Dispose() }
}

& {
  Step 'Looking for the card'
  $cards = @(Get-PSDrive -PSProvider FileSystem | Where-Object {
    (Test-Path (Join-Path $_.Root 'cmdline.txt')) -and (Test-Path (Join-Path $_.Root 'user-data')) })
  if ($cards.Count -eq 0) {
    if (Get-PSDrive -PSProvider FileSystem | Where-Object { Test-Path (Join-Path $_.Root 'dietpi.txt') }) {
      return Fail 'That card has DietPi on it. Write Raspberry Pi OS Lite to it with Etcher, then paste the line again.'
    }
    return Fail 'No Raspberry Pi OS card was found. Write Raspberry Pi OS Lite to it with Etcher, take the card out, put it back in, then paste the line again.'
  }
  $drive = $cards[0].Root
  if ($cards.Count -gt 1) {
    Write-Host 'More than one card is in this computer:'
    for ($i = 0; $i -lt $cards.Count; $i++) { Write-Host ("  {0}. {1}" -f ($i + 1), $cards[$i].Root) }
    $answer = (Read-Host 'Which one (its number)').Trim()
    if ($answer -notmatch '^\d+$' -or [int]$answer -lt 1 -or [int]$answer -gt $cards.Count) { return Fail 'That isn''t one of the numbers. Paste the line again.' }
    $drive = $cards[[int]$answer - 1].Root
  }
  Write-Host "The card is $drive"

  Step 'Finding the newest Undergrowth for the Pi'
  # Not every release has a Pi bundle, so the newest one that does.
  try { $releases = Invoke-RestMethod "https://api.github.com/repos/$repo/releases?per_page=30" -UseBasicParsing }
  catch { return Fail "Couldn't reach GitHub. Is this computer on the internet?" }
  $release = $releases | Where-Object {
    -not $_.draft -and -not $_.prerelease -and
    ($_.assets.name -contains 'prepare-card.ps1') -and ($_.assets.name -like 'undergrowth-*-pi-arm64.tar.gz')
  } | Select-Object -First 1
  if (-not $release) { return Fail 'There is no Undergrowth for the Pi on GitHub yet.' }
  $download = "https://github.com/$repo/releases/download/$($release.tag_name)"
  try { $list = Invoke-RestMethod "$download/latest.json" -UseBasicParsing } catch { return Fail 'The release''s list of files didn''t download. Paste the line again.' }
  $entry = $list.bundles | Where-Object { $_.file -like '*-pi-arm64.tar.gz' } | Select-Object -First 1
  if (-not $entry) { return Fail 'The release''s list of files has no Pi bundle. Paste the line again later.' }
  $about = $entry.text | ConvertFrom-Json
  Write-Host "Undergrowth $($about.version)"

  New-Item -ItemType Directory -Force $folder | Out-Null
  $bundle = Join-Path $folder $entry.file
  Get-ChildItem $folder -Filter 'undergrowth-*-pi-arm64.tar.gz' | Where-Object { $_.Name -ne $entry.file } | Remove-Item
  if (Test-Bundle $bundle $entry.size $about.sha256 $about.bytes) {
    Step "$($entry.file) is already here"
  } else {
    Step ("Downloading {0} (about {1} MB)" -f $entry.file, [math]::Round($entry.size / 1MB))
    try { Invoke-WebRequest "$download/$($entry.file)" -OutFile $bundle -UseBasicParsing } catch { return Fail 'The download didn''t finish. Paste the line again to try again.' }
    if (-not (Test-Bundle $bundle $entry.size $about.sha256 $about.bytes)) {
      Remove-Item $bundle -ErrorAction SilentlyContinue
      return Fail 'The download came out damaged. Paste the line again to try again.'
    }
    Write-Host 'It matches its SHA-256.'
  }
  foreach ($name in 'prepare-card.ps1', 'firstboot.sh', 'undergrowth.txt') {
    try { Invoke-WebRequest "$download/$name" -OutFile (Join-Path $folder $name) -UseBasicParsing } catch { return Fail "$name didn't download. Paste the line again to try again." }
  }

  Step 'Setting up the card'
  & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $folder 'prepare-card.ps1') -Drive $drive -Bundle $bundle
  if ($LASTEXITCODE -ne 0) { return Fail 'The card isn''t ready: see the red line above. Fix that, then paste the line again; the download is kept.' }
}
