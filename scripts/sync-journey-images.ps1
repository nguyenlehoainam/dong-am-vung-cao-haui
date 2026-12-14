$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$projectRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$sourceRoot = Join-Path $projectRoot 'xuân yêu thương'
$staticRoot = Join-Path $projectRoot 'xuan-yeu-thuong/dist'
$imageRoot = Join-Path $staticRoot 'assets/journey'
$jpegEncoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$captions = @{
  '2024' = @('Chia sẻ niềm vui cùng các em', 'Trao những món quà nhỏ đến các em', 'Giao lưu cùng các em tại điểm trường', 'Các em cùng tham gia chương trình', 'Gặp gỡ và trao quà trong chương trình', 'Một góc lớp học của các em', 'Lưu lại kỷ niệm cùng các em và đoàn tình nguyện', 'Chia sẻ niềm vui cùng các em', 'Ảnh lưu niệm trước điểm trường')
  '2025' = @('Các em và đoàn tình nguyện trước sân trường', 'Các thành viên đồng hành trong chương trình')
  '2026' = @('Gặp gỡ các em giữa núi rừng', 'Các em cùng tham gia hoạt động tại sân trường', 'Giao lưu cùng các em nhỏ', 'Những gương mặt trong sân trường', 'Các em nhỏ trong trang phục truyền thống', 'Trao quà và gửi lời chúc đến các em', 'Lưu lại khoảnh khắc bên các em', 'Ảnh tập thể trong chuyến đi', 'Chia sẻ cùng các em tại điểm trường', 'Cùng các em trong một ngày đầy nắng', 'Kỷ niệm cùng đoàn tình nguyện và các em', 'Đại diện chương trình trao quà tại điểm trường')
}
function Save-WebPhoto($photo, [string]$destination, [int]$maxEdge, [long]$quality) {
  $ratio = [math]::Min([double]1, [double]($maxEdge / [math]::Max($photo.Width, $photo.Height)))
  $width = [math]::Max(1, [int][math]::Round($photo.Width * $ratio))
  $height = [math]::Max(1, [int][math]::Round($photo.Height * $ratio))
  $bitmap = New-Object System.Drawing.Bitmap $width, $height
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $settings = New-Object System.Drawing.Imaging.EncoderParameters 1
  try {
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.DrawImage($photo, 0, 0, $width, $height)
    $settings.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), $quality
    $bitmap.Save($destination, $jpegEncoder, $settings)
  } finally { $settings.Dispose(); $graphics.Dispose(); $bitmap.Dispose() }
  return @{width=$width; height=$height}
}
$albums = @()
foreach ($folder in (Get-ChildItem -LiteralPath $sourceRoot -Directory | Where-Object Name -match '^\d{4}$' | Sort-Object Name)) {
  $files = @(Get-ChildItem -LiteralPath $folder.FullName -File | Where-Object Extension -match '^\.(jpg|jpeg|png)$' | Sort-Object Name)
  if (-not $files.Count) { continue }
  $destination = Join-Path $imageRoot $folder.Name
  New-Item -ItemType Directory -Path $destination -Force | Out-Null
  $photos = @()
  for ($index = 0; $index -lt $files.Count; $index++) {
    $file = $files[$index]
    $key = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.Substring(0,16).ToLowerInvariant()
    $fullPath = Join-Path $destination "$key.jpg"
    $thumbPath = Join-Path $destination "$key-thumb.jpg"
    $photo = [System.Drawing.Image]::FromFile($file.FullName)
    try {
      $fullSize = Save-WebPhoto $photo $fullPath 2200 90
      $thumbSize = Save-WebPhoto $photo $thumbPath 900 84
    } finally { $photo.Dispose() }
    $caption = "Kỷ niệm Xuân yêu thương $($folder.Name)"
    if ($captions.ContainsKey($folder.Name) -and $index -lt $captions[$folder.Name].Count) { $caption = $captions[$folder.Name][$index] }
    $photos += [ordered]@{
      src="assets/journey/$($folder.Name)/$key.jpg"
      thumb="assets/journey/$($folder.Name)/$key-thumb.jpg"
      width=$fullSize.width; height=$fullSize.height
      thumbWidth=$thumbSize.width; thumbHeight=$thumbSize.height
      alt=$caption
      original="xuân yêu thương/$($folder.Name)/$($file.Name)"
    }
  }
  $albums += [ordered]@{year=$folder.Name;photos=@($photos)}
}
$json = ConvertTo-Json -InputObject @($albums) -Depth 6
[System.IO.File]::WriteAllText((Join-Path $staticRoot 'journey-data.js'), "const JOURNEY_ALBUMS = $json;" + [Environment]::NewLine, [System.Text.UTF8Encoding]::new($false))
$albums | ForEach-Object { Write-Output "$($_.year): $($_.photos.Count) photos" }
