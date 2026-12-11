# 앱을 GitHub Pages용으로 빌드해 gh-pages 브랜치에 올린다.
# 사용법(web 폴더에서): powershell -ExecutionPolicy Bypass -File scripts\deploy-gh-pages.ps1
$ErrorActionPreference = "Stop"
$web = Split-Path $PSScriptRoot -Parent
$repo = git -C $web remote get-url origin
$name = [IO.Path]::GetFileNameWithoutExtension($repo)

Set-Location $web
$env:BASE_PATH = "/$name"
npx next build
if ($LASTEXITCODE) { throw "build failed" }
node scripts/flatten-segments.mjs out
New-Item -ItemType File -Force out\.nojekyll | Out-Null

$tmp = Join-Path ([IO.Path]::GetTempPath()) "andyou-gh-pages"
if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
Copy-Item -Recurse out $tmp
$sha = git -C $web rev-parse --short HEAD
git -C $tmp init -q -b gh-pages
git -C $tmp add -A
git -C $tmp -c user.name="$(git -C $web config user.name)" -c user.email="$(git -C $web config user.email)" commit -q -m "Deploy app from $sha"
git -C $tmp push -q -f $repo gh-pages
Remove-Item -Recurse -Force $tmp
Write-Host "deployed $sha -> gh-pages"
