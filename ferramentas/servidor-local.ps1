# Servidor local simples (sem instalacao) para a demonstracao.
# Necessario para que as texturas 3D carreguem corretamente no navegador.
param([int]$Port = 8333)
$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) '..'))
$mime = @{
  '.html'='text/html; charset=utf-8'; '.js'='application/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8';
  '.json'='application/json'; '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.svg'='image/svg+xml';
  '.woff2'='font/woff2'; '.mp4'='video/mp4'; '.glb'='model/gltf-binary'; '.txt'='text/plain; charset=utf-8'; '.md'='text/plain; charset=utf-8'; '.ico'='image/x-icon'
}
$listener = $null
for ($p = $Port; $p -lt ($Port + 20); $p++) {
  try { $l = New-Object System.Net.HttpListener; $l.Prefixes.Add("http://localhost:$p/"); $l.Start(); $listener = $l; $Port = $p; break } catch { }
}
if (-not $listener) { Write-Host 'Nao foi possivel iniciar o servidor local.'; exit 1 }
$url = "http://localhost:$Port/index.html"
Write-Host ''
Write-Host '  MILTON OLIVEIRA JUNIOR - REAL ESTATE EXPERIENCE'
Write-Host "  Plataforma aberta em: $url"
Write-Host '  Mantenha esta janela aberta durante a apresentacao. Feche-a para encerrar.'
Write-Host ''
Start-Process $url
while ($listener.IsListening) {
  try {
    $ctx = $listener.GetContext(); $req = $ctx.Request; $res = $ctx.Response
    $rel = [Uri]::UnescapeDataString($req.Url.AbsolutePath.TrimStart('/')); if ($rel -eq '') { $rel = 'index.html' }
    $full = [IO.Path]::GetFullPath((Join-Path $root $rel))
    if ($full.StartsWith($root) -and (Test-Path -LiteralPath $full -PathType Leaf)) {
      $ext = [IO.Path]::GetExtension($full).ToLower()
      $res.ContentType = $(if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' })
      $res.Headers.Add('Accept-Ranges', 'bytes'); $res.Headers.Add('Cache-Control', 'no-cache')
      $fs = [IO.File]::OpenRead($full); $len = $fs.Length; $start = 0; $end = $len - 1
      $range = $req.Headers['Range']
      if ($range -and $range -match 'bytes=(\d*)-(\d*)') {
        if ($matches[1] -ne '') { $start = [int64]$matches[1] }
        if ($matches[2] -ne '') { $end = [Math]::Min([int64]$matches[2], $len - 1) }
        $res.StatusCode = 206; $res.Headers.Add('Content-Range', "bytes $start-$end/$len")
      }
      $count = $end - $start + 1; $res.ContentLength64 = $count; $fs.Seek($start, 'Begin') | Out-Null
      $buf = New-Object byte[] 65536; $left = $count
      while ($left -gt 0) { $n = $fs.Read($buf, 0, [Math]::Min($buf.Length, $left)); if ($n -le 0) { break }; $res.OutputStream.Write($buf, 0, $n); $left -= $n }
      $fs.Close()
    } else { $res.StatusCode = 404 }
    $res.OutputStream.Close()
  } catch { try { $fs.Close() } catch { } }
}
