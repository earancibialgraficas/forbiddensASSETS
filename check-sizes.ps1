$baseDir = 'C:\Users\Orphen\Desktop\foro\forbiddensASSETS\TemaDemoniaco'
$folders = @('backgrounds', 'textures', 'launcher-topbar', 'panels', 'inventory-slots', 'buttons', 'badges', 'decorations', 'icons')

$svgSize = 0
$webpSize = 0

foreach($folder in $folders) {
  $folderPath = Join-Path $baseDir $folder
  if(Test-Path $folderPath) {
    $svgFiles = Get-ChildItem $folderPath -Filter '*.svg' -ErrorAction SilentlyContinue
    $webpFiles = Get-ChildItem $folderPath -Filter '*.webp' -ErrorAction SilentlyContinue
    
    if($svgFiles) {
      $svgSize += ($svgFiles | Measure-Object -Property Length -Sum).Sum
    }
    if($webpFiles) {
      $webpSize += ($webpFiles | Measure-Object -Property Length -Sum).Sum
    }
  }
}

$reduction = if($svgSize -gt 0) { [math]::Round(((1 - $webpSize/$svgSize) * 100), 1) } else { 0 }

Write-Host "SVG total: $([math]::Round($svgSize/1024, 2)) KB"
Write-Host "WebP total: $([math]::Round($webpSize/1024, 2)) KB"
Write-Host "Reduccion: $reduction %"
