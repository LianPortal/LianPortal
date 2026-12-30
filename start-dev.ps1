$ErrorActionPreference = 'Stop'

$existingListener = Get-NetTCPConnection -LocalPort 8788 -State Listen -ErrorAction SilentlyContinue
if ($existingListener) {
  $processIds = ($existingListener | Select-Object -ExpandProperty OwningProcess -Unique) -join ', '
  throw "Port 8788 is already in use (process ID(s): $processIds). Stop the old preview, then run this launcher again."
}

$secureKey = Read-Host -Prompt 'Enter your Gemini API key (input is hidden)' -AsSecureString
if ($secureKey.Length -eq 0) {
  throw 'A Gemini API key is required to start local AI analysis.'
}

$adminEmail = Read-Host -Prompt 'Enter the administrator email address'
if ($adminEmail -notmatch '^[^\s@]+@[^\s@]+\.[^\s@]+$') {
  throw 'Enter a valid administrator email address.'
}
$secureAdminPassword = Read-Host -Prompt 'Enter the administrator password (at least 12 characters; input is hidden)' -AsSecureString
if ($secureAdminPassword.Length -lt 12) {
  $secureAdminPassword.Dispose()
  throw 'The administrator password must be at least 12 characters.'
}

$keyPointer = [IntPtr]::Zero
$adminPasswordPointer = [IntPtr]::Zero
try {
  $keyPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureKey)
  $apiKey = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($keyPointer).Trim()
  if ([string]::IsNullOrWhiteSpace($apiKey)) {
    throw 'A Gemini API key is required to start local AI analysis.'
  }
  if ($apiKey -match '[\r\n]') {
    throw 'The Gemini API key must be a single line.'
  }
  $adminPasswordPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureAdminPassword)
  $adminPassword = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($adminPasswordPointer)
  $sessionBytes = New-Object byte[] 48
  $randomGenerator = [Security.Cryptography.RandomNumberGenerator]::Create()
  $randomGenerator.GetBytes($sessionBytes)
  $randomGenerator.Dispose()
  $sessionSecret = [Convert]::ToBase64String($sessionBytes)
}
finally {
  if ($keyPointer -ne [IntPtr]::Zero) {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($keyPointer)
  }
  if ($adminPasswordPointer -ne [IntPtr]::Zero) {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($adminPasswordPointer)
  }
  $secureKey.Dispose()
  $secureAdminPassword.Dispose()
}

Push-Location -LiteralPath $PSScriptRoot
try {
  & npx.cmd --yes wrangler d1 migrations apply lian-portal --local
  if ($LASTEXITCODE -ne 0) {
    throw "Could not apply local D1 migrations (exit code $LASTEXITCODE)."
  }
  & npx.cmd --yes wrangler pages dev . --ip 127.0.0.1 --port 8788 --compatibility-date=2026-12-17 --binding "GEMINI_API_KEY=$apiKey" --binding "ADMIN_EMAIL=$adminEmail" --binding "ADMIN_PASSWORD=$adminPassword" --binding "SESSION_SECRET=$sessionSecret"
  if ($LASTEXITCODE -ne 0) {
    throw "Wrangler exited with code $LASTEXITCODE."
  }
}
finally {
  Pop-Location
  $apiKey = $null
  $adminPassword = $null
  $sessionSecret = $null
}
