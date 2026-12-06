# Gets Undergrowth onto a Windows 10 or 11 computer in one go. Run it by pasting
# this line into PowerShell:
#
#   irm https://raw.githubusercontent.com/colepurbaugh/undergrowth-docs/main/get-undergrowth.ps1 | iex
#
# It downloads the newest release from github.com/colepurbaugh/undergrowth-releases
# into the Undergrowth folder in your user folder, unpacks it, and puts an
# Undergrowth icon on the desktop. No account and no administrator rights are
# needed. After that, updates come through the Update button on the Data page.

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'   # Invoke-WebRequest is far slower drawing its bar
$releases = 'https://github.com/colepurbaugh/undergrowth-releases/releases/latest/download'
$home_ = Join-Path $env:USERPROFILE 'Undergrowth'

function Step($text) { Write-Host "`n== $text" -ForegroundColor Green }
function Fail($text) { Write-Host "`n$text" -ForegroundColor Red; return }

& {
  if (-not [Environment]::Is64BitOperatingSystem) { return Fail 'This needs 64-bit Windows.' }
  if (-not (Get-Command tar.exe -ErrorAction SilentlyContinue)) { return Fail 'This needs Windows 10 (from 2018) or Windows 11.' }
  if (Get-ChildItem $home_ -Directory -Filter 'undergrowth-*' -ErrorAction SilentlyContinue | Where-Object { Test-Path (Join-Path $_.FullName 'node\node.exe') }) {
    return Fail "Undergrowth is already installed in $home_. Updates are on its Data page: double-click the Undergrowth icon and open Data."
  }

  Step 'Finding the newest version'
  try { $version = (Invoke-RestMethod "$releases/latest.json").version } catch { return Fail "Couldn't find the newest version on GitHub. Is this computer on the internet?" }
  $file = "undergrowth-$version-win-x64.tar.gz"
  Write-Host "Undergrowth $version"

  Step "Downloading $file (about 75 MB)"
  New-Item -ItemType Directory -Force $home_ | Out-Null
  $download = Join-Path $home_ $file
  try { Invoke-WebRequest "$releases/$file" -OutFile $download -UseBasicParsing } catch { return Fail 'The download didn''t finish. Paste the line again to try again.' }

  Step "Unpacking it into $home_"
  tar.exe -xzf $download -C $home_
  if ($LASTEXITCODE -ne 0) { return Fail 'It didn''t unpack. Paste the line again to try again.' }
  Remove-Item $download
  Copy-Item (Join-Path $home_ "undergrowth-$version\app\windows\Undergrowth.cmd") (Join-Path $home_ 'Undergrowth.cmd') -Force

  Step 'Adding the Undergrowth icon'
  $shell = New-Object -ComObject WScript.Shell
  foreach ($folder in @([Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('Programs'))) {
    $link = $shell.CreateShortcut((Join-Path $folder 'Undergrowth.lnk'))
    $link.TargetPath = Join-Path $home_ 'Undergrowth.cmd'
    $link.WorkingDirectory = $home_
    $link.Description = 'Start Undergrowth and open it in the browser'
    $link.Save()
  }

  Step 'Undergrowth is installed'
  Write-Host 'Double-click the Undergrowth icon on the desktop (or find it in the Start menu) to start it.'
}
