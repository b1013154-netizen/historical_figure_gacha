const fs=require('fs');
const sharp=require('C:/Users/b1013/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const root='C:/AIMovie/HomePage/public';
const designs=[
[649,'court','lady','palace','#795675'],[650,'suit','moustache','scroll','#3c6159'],[651,'coat','moustache','pen','#896747'],[652,'robe','lady','pen','#69557b'],
[653,'armor','beard','ship','#315e6b'],[654,'crown','beard','book','#934d3e'],[655,'crown','longbeard','mountain','#4e6971'],[656,'armor','moustache','mountain','#845b43'],
[658,'robe','lady','bamboo','#547566'],[659,'scholar','longbeard','book','#605873'],[660,'scholar','beard','scroll','#4a5e76'],[661,'scholar','moustache','tower','#626746'],
[662,'diadem','smooth','pillar','#926b44'],[663,'diadem','moustache','palace','#52716a'],[664,'steppe','beard','coin','#886247'],[665,'cloth','smooth','stars','#405b78'],
[666,'cloth','beard','stars','#555b7c'],[667,'cloth','longhair','cloud','#607c72'],[668,'diadem','moustache','tower','#90684f'],[669,'turban','moustache','palace','#4a7371'],
[670,'turban','beard','book','#616f51'],[671,'turban','beard','stars','#754f6c'],[672,'turban','moustache','flower','#58795c'],[675,'turban','beard','mountain','#7d583b'],
[676,'turban','lady','fort','#576e7a'],[677,'shawl','glasses','wheel','#6b7767'],[678,'cap','smooth','rose','#496175'],[679,'robe','sage','pen','#806c51'],
[680,'suit','smooth','math','#4f696b'],[681,'veil','veiled','desert','#817148']
];
const gold='#deba74',ink='#332e2b',paper='#f3dfb6';
const props={
palace:'M8 95h56V76H8zm-5-19 33-22 34 22z M15 88h42 M17 95V79m10 16V79m11 16V79m10 16V79',
fort:'M6 94V64h9v8h9v-8h10v8h10v-8h14v30zm22 0V83q6-12 12 0v11',
book:'M3 70q18-8 31 2 15-10 31-2v30q-17-5-31 2-14-8-31-2zm31 2v29 M8 77l18 1m-18 6 18 1m13-7 17-3m-17 10 17-3',
pen:'M4 99q17-25 35-54 18-7 25-4-8 28-32 31l-28 27z M9 96l45-47m-19 23 3-13',
scroll:'M4 73q1-8 7-8h43q9 2 7 10v18H16V72q-5-7-9 0zm18 3h27m-27 6h23m-23 6h28',
ship:'M1 83q27 6 65-2L51 97H16z M28 84V49l-18 28h18m5 5V56l19 20H34m-32 26 11-2 9 2 12-2 12 2 13-2',
mountain:'M0 99l24-38 10 11 16-29 28 55M15 78l10-16 8 12m9-12 8-16 9 18',
tower:'M4 96h62m-57-6h50l-5-9H15zm6-16h37l-4-8H20zm7-15h24l-4-8H26zm6-15h12l-6-15z',
stars:'M1 90l15-21 15 10 9-29 21 12 M7 93l13 4m17-60v10m-5-5h10m17 39v9m-4-4h8',
bamboo:'M12 100l10-62m9 60 13-64M16 74q-14-4-14-12 14 4 15 11m1-7q18-7 17-14-14 2-17 14m18 14q18-5 22-17-17 6-22 17',
cloud:'M1 87q-2-13 11-14 3-17 17-10 10-15 20-3 13-1 15 10 9 15-8 17z M9 96h43',
coin:'M35 52a23 23 0 1 1-.1 0m0 5a18 18 0 1 1-.1 0m-5 28 6-20 5 21m-12-8h12',
pillar:'M17 97h36m-29-5V61h22v31m-27-33h31l-3-7H22zm9 5v23m6-23v23m6-23v23',
flower:'M34 97V66m0 18q-19-18-25-12 5 13 25 12m1-14q17-14 22-8-3 12-22 8M35 63q-16-2-10-12-2-13 10-8 11-6 13 6 9 13-13 14',
rose:'M30 96l6-35m-4 18q-14-12-18-7 5 10 18 7m4-18q-15-4-9-16 4-7 11-1 11-5 13 6 2 10-15 11',
wheel:'M35 52a22 22 0 1 1-.1 0 M35 53v43M14 74h43M20 59l30 30m0-30L20 89',
math:'M4 85q7-23 15-5t14-6 14 1 18-8 M2 96h60M5 94V58',
desert:'M0 93q18-15 37-9t35-9M0 101q23-12 41-6m2-31q-15 0-9-16-18 13-1 21z'};
function make([id,style,feature,prop,color]){
 const f=id%7, flip=id%3===0, female=feature==='lady', n=feature==='sage'?'#d2c6b0':ink;
 const skin=['#cb976e','#c89062','#dfab80','#d7a17a'][id%4];
 const head={
 court:'<path d="M40 70q12-28 41-19l48-9 11 13-16 9-16 15-31-10-24 6z"/><path fill="'+gold+'" d="M45 61l8-13 11 3 5 9 14-8 6 7-12 6-17-4-7 8z"/>',
 crown:'<path d="M49 74V39q33-15 61 0v36z"/><path fill="'+gold+'" d="M50 54h59v5H50z"/>',
 scholar:'<path d="M44 74l9-5 2-36 49-1 3 36 15 5-1 5-78-1z"/>',
 armor:'<path d="M34 77l9-7q2-30 31-37l5-14 6 15q25 5 31 35l12 8-22 9-61-1z"/><path fill="'+gold+'" d="M45 74q30-17 64 0v4q-31-10-64 0z"/>',
 turban:'<path fill="#e4bc79" d="M44 76q-9-25 15-34 23-20 52 6l6 18-8 13q-33-15-65-3z"/><path fill="none" stroke="#9b693f" d="M48 71q16-22 53-27M49 60q24-1 58 11M77 49l27 14"/>',
 diadem:'<path d="M47 79q-9-30 15-36 37-17 51 15l-5 21z"/><path fill="'+gold+'" d="M45 68l4-18 12 10 13-21 13 16 15-14 9 18v9q-37-9-66 0z"/>',
 steppe:'<path d="M39 76l9-16q1-26 29-34 32 11 34 35l8 13-30-2z"/>',
 cap:'<path fill="'+paper+'" d="M46 68l6-23 53-7 8 25-9 7z"/>',
 cloth:'<path fill="#d8bb8a" d="M42 77q-1-34 22-43 30-13 52 28l5 42-12 3-10-39-37-8-12 24z"/>',
 veil:'<path fill="#ede2c5" d="M28 112l11-53q11-35 40-35 35 3 41 43l13 59-28 15-55-11z"/><path fill="#b7ae92" d="M55 75q24-16 46-5l-2 42-25 20-24-25z"/>'
 }[style];
 const hair=feature==='glasses'?'':female||feature==='longhair'||feature==='sage'?'<path fill="'+n+'" d="M40 103q-9-58 28-66 40-11 50 39l7 63-23-13-6-66-30-5-10 53-18 19z"/>':'';
 const bare=feature==='glasses'?'':female?'<path d="M42 82q-11-39 21-46 33-14 52 20l-6 22-11-16-25-14-17 28z"/>':'<path fill="'+n+'" d="M43 81q-9-29 15-43 31-17 57 12l-4 22-18-15q-27 12-44 6l-1 17z"/>';
 const clothes=style==='suit'||style==='coat'?'<path fill="#273c3a" d="M7 183q1-37 45-49l23 26 26-26q46 6 51 49z"/><path fill="'+paper+'" d="M54 133l22 25 22-24-20 43z"/><path d="M72 150h10l-3 7 4 14-6 7-6-11 4-11z"/>':'<path fill="'+color+'" d="M4 186q1-36 51-53l17 10 23-11q46 6 58 54z"/><path fill="'+gold+'" d="M49 136l10-5 27 18-21 36H52l23-35z"/><path fill="none" stroke="'+gold+'" d="M10 178q13-28 39-36m48 4q20 7 40 29"/>';
 const beard=['beard','moustache','longbeard','sage'].includes(feature)?'<path fill="'+n+'" d="M67 101q7-6 13-2 9-4 16 2l4 5q-8 0-18-4-10 4-17 5z"/>'+(['beard','longbeard','sage'].includes(feature)?'<path fill="'+n+'" d="M47 93q6 19 18 17l15 8 17-7 9-14q3 21-13 34l-15 '+(feature==='sage'?23:10)+'-16-18q-17-12-15-33z"/>':''):'';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 200" width="360" height="400"><defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="'+gold+'"/></pattern></defs><rect width="180" height="200" fill="'+color+'"/><rect width="180" height="200" fill="url(#dots)" opacity=".45"/><circle cx="92" cy="95" r="81" fill="'+paper+'" opacity=".35"/><g fill="none" stroke="'+paper+'" stroke-width="1.4" transform="translate(2,2) scale(.78)"><path d="'+props[prop]+'"/></g><g transform="translate('+(flip?171:8)+' 11) scale('+(flip?-1:1)+' 1)" fill="'+ink+'">'+hair+clothes+'<path fill="'+skin+'" d="M59 115v18q12 15 28 12l8-14-6-19z"/><path fill="'+skin+'" stroke="'+ink+'" stroke-width="1.3" d="M45 71q0-30 32-30 33 1 35 31l-3 22-6 16-19 '+(14+f)+'q-14 4-29-12l-8-20q-12-1-10-13 1-8 8-3z"/><path fill="#aa7558" d="M44 80q7 1 6 12l-5-2zm43-10 6 16 6 7-13 2 6-4z"/><path fill="none" stroke="'+ink+'" stroke-width="2.3" stroke-linecap="round" d="M54 '+(74-f)+'q8-4 15-1m20-2 13-2M56 80q7-4 13-1m20-2 11-1"/><circle cx="64" cy="80" r="2.2"/><circle cx="96" cy="77" r="2"/><path fill="none" stroke="'+ink+'" stroke-linecap="round" d="M71 105q10 3 18-2m-15 8 10-1"/>'+beard+(head||bare)+(feature==='glasses'?'<g fill="none" stroke="'+ink+'" stroke-width="1.6"><circle cx="62" cy="80" r="10"/><circle cx="97" cy="77" r="9"/><path d="M72 78l16-2m-37 3-10-4"/></g>':'')+'</g><path fill="none" stroke="'+gold+'" stroke-width="1" d="M5 6h170v188H5z"/></svg>';
}
(async()=>{for(const design of designs){await sharp(Buffer.from(make(design))).jpeg({quality:91}).toFile(root+'/assets/history-art/i-'+design[0]+'.jpg')}})().catch(e=>{console.error(e);process.exitCode=1});
