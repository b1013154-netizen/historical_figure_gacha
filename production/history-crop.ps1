$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$dir='C:/AIMovie/history-sheets'
$dest='C:/AIMovie/HomePage/public/assets/history-art'
$groups=Get-Content "$dir/groups.json" -Raw | ConvertFrom-Json -NoEnumerate
$first=@(1,2,6,14,35,40,119,138,216,217,264,265,267,268,269,275,298,303,304,414,451,485,519,586,657,697,142,140,79,971)
$jpg=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$ep=[Drawing.Imaging.EncoderParameters]::new(1)
$ep.Param[0]=[Drawing.Imaging.EncoderParameter]::new([Drawing.Imaging.Encoder]::Quality,[long]88)
for($j=0;$j -le $groups.Count;$j++){
 $source="$dir/$j.png"
 if(!(Test-Path $source)){continue}
 if($j -notin @(0,1,5) -and !(Test-Path "$dir/$j.verified")){continue}
 $ids=if($j -eq 0){$first}else{$groups[$j-1]}
 $sheet=[Drawing.Bitmap]::new($source)
 try{
  for($k=0;$k -lt $ids.Count;$k++){
   $pidNumber=$ids[$k];$f="$dest/i-$pidNumber.jpg"
   if((Test-Path $f) -and (Get-Item $f).LastWriteTimeUtc -ge (Get-Item $source).LastWriteTimeUtc){continue}
   $x=$k%5;$y=[math]::Floor($k/5)
   $wide=$sheet.Width/5;$high=$sheet.Height/6
   $rect=[Drawing.Rectangle]::new([int](($x+.052)*$wide),[int](($y+.04)*$high),[int]($wide*.896),[int]($high*.92))
   $tile=$sheet.Clone($rect,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
   try{$tile.Save($f,$jpg,$ep)}finally{$tile.Dispose()}
  }
 }finally{$sheet.Dispose()}
}
$ep.Dispose()

