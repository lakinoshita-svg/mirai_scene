param(
    [string]$message = "Publish career preview",
    [switch]$PrepareOnly
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# 通常のdistは導入用19件。GitHubには指定バッチを含む確認用ビルドを配信する。
# ビルドが失敗した場合はコピー・コミット・pushへ進まない。
Push-Location $PSScriptRoot
try {
    node scripts/buildPreview.mjs
    if ($LASTEXITCODE -ne 0) { throw '確認用ビルドに失敗しました。' }

    $preview = Get-Content -LiteralPath 'tmp/previewBuild.json' -Raw -Encoding UTF8 | ConvertFrom-Json
    $previewRoot = (Resolve-Path -LiteralPath $preview.output).Path
    $temporaryRoot = (Join-Path $PSScriptRoot 'tmp') + [IO.Path]::DirectorySeparatorChar
    if (-not $previewRoot.StartsWith($temporaryRoot, [StringComparison]::OrdinalIgnoreCase)) {
        throw '確認用ビルドの出力先が作業領域外です。'
    }
    $catalog = Get-Content -LiteralPath (Join-Path $previewRoot 'catalog/index.json') -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($catalog.Count -ne $preview.count) { throw '確認用ビルドと一覧の件数が一致しません。' }

    # 配信ファイルだけを配置し、制作元・導入用ZIPと同名の出力は受け付けない。
    $allowedNames = @('_astro', 'about', 'assets', 'careers', 'catalog', 'explore', 'integration', '404.html', 'favicon.svg', 'index.html')
    $items = @(Get-ChildItem -LiteralPath $previewRoot -Force)
    if (@($items | Where-Object { $_.Name -notin $allowedNames }).Count) {
        throw '確認用ビルドに未定義の配信ファイルがあります。'
    }
    foreach ($item in $items) {
        Copy-Item -LiteralPath $item.FullName -Destination $PSScriptRoot -Recurse -Force
    }
    Write-Host "GitHub確認サイト: $($preview.count)体験（下書き$($preview.draftCount)体験）"

    # 手元の検証では配信ファイルの配置までで終了できる。
    if ($PrepareOnly) { return }

    git add .
    if ($LASTEXITCODE -ne 0) { throw 'Gitへの登録に失敗しました。' }
    $changes = git status --porcelain
    if ($LASTEXITCODE -ne 0) { throw 'Gitの状態を確認できません。' }
    if ($changes) {
        git commit -m $message
        if ($LASTEXITCODE -ne 0) { throw 'コミットに失敗しました。' }
    }

    # コミット済み・未送信の状態でもpushする。配信完了はGitHub Pagesで確認する。
    git push
    if ($LASTEXITCODE -ne 0) { throw 'GitHubへの送信に失敗しました。' }
    Write-Host 'GitHubへの送信が完了しました。GitHub Pagesの配信完了と画面の件数を確認してください。'
}
finally {
    Pop-Location
}
