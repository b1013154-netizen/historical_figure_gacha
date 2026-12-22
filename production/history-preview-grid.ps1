param([string]$name='history-panels')
Add-Type -AssemblyName System.Drawing
$dir='C:/AIMovie/history-sheets'
$list=@(Get-ChildItem $dir -Filter '*.png' | Where-Object {([int]$_.BaseName) -in @(0,1,5) -or (Test-Path "$dir/$($_.BaseName).verified")} | Sort-Object {[int]$_.BaseName})
$cols=5;$width=155;$height=192
$thumb=[Drawing.Bitmap]::new($cols*$width,[int]([math]::Ceiling($list.Count/$cols)*$height))
$g=[Drawing.Graphics]::FromImage($thumb);$g.Clear([Drawing.Color]::White);$g.InterpolationMode='HighQualityBicubic'
for($n=0;$n -lt $list.Count;$n++){
 $pic=[Drawing.Image]::FromFile($list[$n].FullName)
 $x=($n%$cols)*$width;$y=[math]::Floor($n/$cols)*$height
 $g.DrawImage($pic,[int]$x,[int]$y,$width,175)
 $g.DrawString($list[$n].BaseName,[Drawing.SystemFonts]::CaptionFont,[Drawing.Brushes]::Black,[float]$x,[float]($y+175))
 $pic.Dispose()
}
$thumb.Save("C:/AIMovie/$name.jpg",[Drawing.Imaging.ImageFormat]::Jpeg);$g.Dispose();$thumb.Dispose()
Write-Output "$($list.Count) sheets"
