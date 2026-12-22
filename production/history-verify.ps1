$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$root='C:/AIMovie/HomePage/public'
$people=@(Get-Content "$root/history-people.json" -Raw -Encoding utf8 | ConvertFrom-Json)
$hashes=[Collections.Generic.HashSet[string]]::new()
$named=[Collections.Generic.HashSet[string]]::new()
[int64]$bytes=0
foreach($person in $people){
 if(!$named.Add($person.name)){throw "Duplicate name: $($person.name)"}
 if(!$person.picture.StartsWith('/assets/history-art/')){throw "Missing local art: $($person.name)"}
 $f=Join-Path $root $person.picture.TrimStart('/')
 if(!$hashes.Add((Get-FileHash $f).Hash)){throw "Duplicate illustrated image: $($person.name)"}
 $im=[Drawing.Image]::FromFile($f)
 try{if($im.Width -lt 70 -or $im.Height -lt 70){throw "Undersized: $f"}}finally{$im.Dispose()}
 $bytes+=(Get-Item $f).Length
 if(!$person.bio -or $person.bio.Contains('曖昧さ回避')){throw "Biography missing: $($person.name)"}
}
if($people.Count -ne 1000){throw 'Catalog count mismatch'}
Write-Output "Validated $($named.Count) names and $($hashes.Count) decoded unique images; assets $([Math]::Round($bytes/1MB,1)) MiB"
