Add-Type -AssemblyName System.Drawing

$src = 'C:\Users\Notebook\.gemini\antigravity\brain\68f82358-75ee-4a96-909c-fb00c8806903\.user_uploaded\media_1795693206125_97ac90e0.jpg'
$dst = 'c:\Users\Notebook\OneDrive\Documentos\Portifólio certo ultimo de vdd\img\pilar_grego.png'

$orig = [System.Drawing.Bitmap]::new($src)
$w = $orig.Width
$h = $orig.Height

$bmp = [System.Drawing.Bitmap]::new($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.DrawImage($orig, 0, 0, $w, $h)
$g.Dispose()

$tolerance = 38
$queue = [System.Collections.Generic.Queue[System.Drawing.Point]]::new()

for ($y = 0; $y -lt $h; $y++) {
    $queue.Enqueue([System.Drawing.Point]::new(0, $y))
    $queue.Enqueue([System.Drawing.Point]::new($w - 1, $y))
}
for ($x = 0; $x -lt $w; $x++) {
    $queue.Enqueue([System.Drawing.Point]::new($x, 0))
    $queue.Enqueue([System.Drawing.Point]::new($x, $h - 1))
}

$visited = [System.Collections.Generic.HashSet[long]]::new()
$transparent = [System.Drawing.Color]::FromArgb(0, 0, 0, 0)

while ($queue.Count -gt 0) {
    $pt = $queue.Dequeue()
    $x = $pt.X
    $y = $pt.Y
    if ($x -lt 0 -or $x -ge $w -or $y -lt 0 -or $y -ge $h) { continue }
    $key = [long]$y * $w + $x
    if ($visited.Contains($key)) { continue }
    [void]$visited.Add($key)
    $c = $bmp.GetPixel($x, $y)
    $avg = ([int]$c.R + [int]$c.G + [int]$c.B) / 3
    $isGray = ([Math]::Abs([int]$c.R - $avg) -lt $tolerance) -and ([Math]::Abs([int]$c.G - $avg) -lt $tolerance) -and ([Math]::Abs([int]$c.B - $avg) -lt $tolerance) -and ($avg -gt 148)
    if ($isGray) {
        $bmp.SetPixel($x, $y, $transparent)
        $queue.Enqueue([System.Drawing.Point]::new($x + 1, $y))
        $queue.Enqueue([System.Drawing.Point]::new($x - 1, $y))
        $queue.Enqueue([System.Drawing.Point]::new($x, $y + 1))
        $queue.Enqueue([System.Drawing.Point]::new($x, $y - 1))
    }
}

$bmp.Save($dst, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$orig.Dispose()
Write-Host "Pilar salvo: $dst"
