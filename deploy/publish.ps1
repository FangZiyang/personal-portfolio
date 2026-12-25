# Run after npm run build. Pass an existing SSH host alias.
param([Parameter(Mandatory)][ValidatePattern('^[A-Za-z0-9][A-Za-z0-9.-]*$')][string] $HostAlias)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)
$revision = git rev-parse --short HEAD
if ($LASTEXITCODE -ne 0) { throw 'Cannot identify source revision' }
$release = "$revision-$(Get-Date -AsUTC -Format 'yyyyMMddHHmmss')"
$remote = "sites/ryanfang.cc.cd/releases/$release"
$options = @('-o','StrictHostKeyChecking=yes','-o','BatchMode=yes','-o','ConnectTimeout=15')
$stage = Join-Path ([System.IO.Path]::GetTempPath()) "portfolio-$release"
$www = Join-Path $stage 'www'
New-Item -ItemType Directory -Path $www | Out-Null
try {
    Copy-Item build/* -Destination $www -Recurse -Exclude '*.map','CNAME'
    Copy-Item deploy/visits.js -Destination $www
    foreach ($file in 'compose.yaml','nginx.conf','release.sh','report.py') {
        $content = [IO.File]::ReadAllText((Join-Path $PSScriptRoot $file)).Replace("`r`n","`n")
        [IO.File]::WriteAllText((Join-Path $stage $file), $content)
    }
    $index = Join-Path $www 'index.html'
    $html = [IO.File]::ReadAllText($index)
    if ($html -notmatch '<script[^>]*src="\./static/js/main\.' -or $html -notmatch '</body>') { throw 'Build with relative asset paths first' }
    # Start the two above-the-fold fonts alongside the app, before React renders.
    $assets = (Get-Content -LiteralPath (Join-Path $www 'asset-manifest.json') -Raw | ConvertFrom-Json -AsHashtable).files
    foreach ($font in 'dm-sans', 'source-serif-4') {
        $src = $assets["static/media/$font.woff2"]
        if ($src -and (Test-Path -LiteralPath (Join-Path $www $src))) {
            $preload = '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + $src + '">'
            $html = $html.Replace('</head>', $preload + '</head>')
        }
    }
    [IO.File]::WriteAllText($index, $html.Replace('</body>', '<script defer src="./visits.js"></script></body>'))
    if (Get-ChildItem -Path $www -Recurse -File -Filter '*.map') { throw 'Unexpected source maps' }
    & ssh @options $HostAlias "umask 077 && mkdir -p sites/ryanfang.cc.cd/releases && mkdir $remote"
    if ($LASTEXITCODE -ne 0) { throw 'Cannot prepare new release' }
    & scp @options -qr "$stage/." "${HostAlias}:$remote/"
    if ($LASTEXITCODE -ne 0) { throw 'Release copy failed' }
    & ssh @options $HostAlias "sh $remote/release.sh $release"
    if ($LASTEXITCODE -ne 0) { throw 'Check release health' }
} finally {
    if ($stage -eq (Join-Path ([IO.Path]::GetTempPath()) "portfolio-$release") -and $release -match '^[a-f0-9]+-\d{14}$') {
        Remove-Item -LiteralPath $stage -Recurse -Force
    }
}
