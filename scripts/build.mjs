import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
await fs.rm(dist,{recursive:true,force:true});
await fs.mkdir(dist,{recursive:true});
await fs.cp(path.join(root,'public/endpapers'),path.join(dist,'endpapers'),{recursive:true});
await fs.copyFile(path.join(root,'public/favicon.svg'),path.join(dist,'favicon.svg'));
await fs.cp(path.join(root,'public/covers'),path.join(dist,'covers'),{recursive:true});

const bestBoyCover=await fs.readFile(path.join(dist,'covers/best-boy-in-the-world.jpg'));
if(bestBoyCover.length<15000||bestBoyCover[0]!==255||bestBoyCover[1]!==216)throw Error('Best Boy in the World cover is missing or invalid');
const darkCover=await fs.readFile(path.join(dist,'covers/dark-liquid-skies.webp'));
if(darkCover.toString('ascii',0,4)!=='RIFF'||darkCover.toString('ascii',8,12)!=='WEBP'||(darkCover.readUInt16LE(26)&0x3fff)!==360||(darkCover.readUInt16LE(28)&0x3fff)!==549)throw Error('Dark Liquid Skies cover missing or incorrect dimensions');
await fs.mkdir(path.join(dist,'steelebird'),{recursive:true});
for(const asset of ['steelebird.css','components.css','steelebird.js','forms.js','catalog-components.css','catalog-components.js','portal-components.css']) await fs.copyFile(path.join(root,'steelebird',asset),path.join(dist,'steelebird',asset));
for(const route of ['','about','submissions','contact','pattern-review','bigfiles']){
 const from=path.join(root,'steelebird',route,'index.html');
 const out=path.join(dist,route,'index.html');
 await fs.mkdir(path.dirname(out),{recursive:true});
 await fs.copyFile(from,out);
}
const agentFrom=path.join(root,'steelebird/partners/michele-mortimer-7p4q/index.html');
const agentOut=path.join(dist,'partners/michele-mortimer-7p4q/index.html');
await fs.mkdir(path.dirname(agentOut),{recursive:true});
await fs.copyFile(agentFrom,agentOut);
const donaldFrom=path.join(root,'steelebird/partners/donald-winchester-wl7p4q/index.html');
const donaldOut=path.join(dist,'partners/donald-winchester-wl7p4q/index.html');
await fs.mkdir(path.dirname(donaldOut),{recursive:true});
await fs.copyFile(donaldFrom,donaldOut);
const janineFrom=path.join(root,'steelebird/partners/janine-jensen-ch7p4q/index.html');
const janineOut=path.join(dist,'partners/janine-jensen-ch7p4q/index.html');
await fs.mkdir(path.dirname(janineOut),{recursive:true});
await fs.copyFile(janineFrom,janineOut);
const helenFrom=path.join(root,'steelebird/partners/helen-edwards-her8m6q2/index.html');
const helenOut=path.join(dist,'partners/helen-edwards-her8m6q2/index.html');
await fs.mkdir(path.dirname(helenOut),{recursive:true});
await fs.copyFile(helenFrom,helenOut);

const marianneFrom=path.join(root,'steelebird/partners/marianne-gunn-oconnor-f8w2k9v6/index.html');
const marianneOut=path.join(dist,'partners/marianne-gunn-oconnor-f8w2k9v6/index.html');
await fs.mkdir(path.dirname(marianneOut),{recursive:true});
await fs.copyFile(marianneFrom,marianneOut);

const jetFrom=path.join(root,'steelebird/partners/jet-purdie-hunter-7q4m9c2v/index.html');
const jetOut=path.join(dist,'partners/jet-purdie-hunter-7q4m9c2v/index.html');
await fs.mkdir(path.dirname(jetOut),{recursive:true});
await fs.copyFile(jetFrom,jetOut);

const chrisFrom=path.join(root,'steelebird/partners/chris-allen-dylan-6m9q4v2k/index.html');
const chrisOut=path.join(dist,'partners/chris-allen-dylan-6m9q4v2k/index.html');
await fs.mkdir(path.dirname(chrisOut),{recursive:true});
await fs.copyFile(chrisFrom,chrisOut);

const transatlanticFrom=path.join(root,'steelebird/partners/transatlantic-agency-8q6m4v2k/index.html');
const transatlanticOut=path.join(dist,'partners/transatlantic-agency-8q6m4v2k/index.html');
await fs.mkdir(path.dirname(transatlanticOut),{recursive:true});
await fs.copyFile(transatlanticFrom,transatlanticOut);

const oliverFrom=path.join(root,'steelebird/partners/oliver-munday-literary-7q4m8c2v/index.html');
const oliverOut=path.join(dist,'partners/oliver-munday-literary-7q4m8c2v/index.html');
await fs.mkdir(path.dirname(oliverOut),{recursive:true});
await fs.copyFile(oliverFrom,oliverOut);

const lineFrom=path.join(root,'steelebird/partners/niall-bourke-line-9m4q7c2v/index.html');
const lineOut=path.join(dist,'partners/niall-bourke-line-9m4q7c2v/index.html');
await fs.mkdir(path.dirname(lineOut),{recursive:true});
await fs.copyFile(lineFrom,lineOut);
const gabrielFrom=path.join(root,'steelebird/partners/gabriel-fulcher-8q3m7v2k/index.html');
const gabrielOut=path.join(dist,'partners/gabriel-fulcher-8q3m7v2k/index.html');
await fs.mkdir(path.dirname(gabrielOut),{recursive:true});
await fs.copyFile(gabrielFrom,gabrielOut);

const natalieFrom=path.join(root,'steelebird/partners/natalie-six-weeks-6v9q3k8m/index.html');
const natalieOut=path.join(dist,'partners/natalie-six-weeks-6v9q3k8m/index.html');
await fs.mkdir(path.dirname(natalieOut),{recursive:true});
await fs.copyFile(natalieFrom,natalieOut);
const sharp=(await import('sharp')).default;
// Match the portal's existing endpaper, navy and cream identity.
const previewPattern=await sharp(path.join(dist,'endpapers/collection/03-ebony-marble.webp')).resize(1200,630,{fit:'cover'}).png().toBuffer();
// Exact approved website wordmark: Space Grotesk Bold, -.075em tracking, #365d9b.
// Convert glyphs to paths so the renderer cannot silently substitute another typeface.
const fontkit=await import('fontkit');
const wordmarkFont=fontkit.create(await fs.readFile(path.join(root,'node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2')));
const wordmarkRun=wordmarkFont.layout('Steelebird');
const wordmarkScale=138/wordmarkFont.unitsPerEm;
const wordmarkTrack=-.075*138;
let glyphX=0,glyphMin=Infinity,glyphMax=-Infinity;
const wordmarkPaths=wordmarkRun.glyphs.map((glyph,i)=>{
 const pos=wordmarkRun.positions[i], x=glyphX+pos.xOffset*wordmarkScale;
 glyphMin=Math.min(glyphMin,x+glyph.bbox.minX*wordmarkScale);
 glyphMax=Math.max(glyphMax,x+glyph.bbox.maxX*wordmarkScale);
 glyphX+=pos.xAdvance*wordmarkScale+wordmarkTrack;
 return '<path transform="translate('+x+' '+(-pos.yOffset*wordmarkScale)+') scale('+wordmarkScale+' '+(-wordmarkScale)+')" d="'+glyph.path.toSVG()+'"/>';
}).join('');
if(!wordmarkPaths.includes('d="M')||!Number.isFinite(glyphMin)||!Number.isFinite(glyphMax))throw Error('Space Grotesk outline render failed');
const wordmark='<g fill="#365d9b" transform="translate('+(600-(glyphMin+glyphMax)/2)+' 350)">'+wordmarkPaths+'</g>';
const previewOverlay=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#172348" opacity=".28"/><rect x="150" y="106" width="900" height="418" rx="5" fill="#fffaf2"/><rect x="166" y="122" width="868" height="386" rx="2" fill="none" stroke="#172348" stroke-width="2"/>'+wordmark+'<path d="M510 396H690" stroke="#172348" stroke-width="2"/><rect x="594" y="390" width="12" height="12" fill="#d52d3a"/></svg>');
await sharp(previewPattern).composite([{input:previewOverlay}]).jpeg({quality:87,mozjpeg:true}).toFile(path.join(path.dirname(natalieOut),'share-preview-v3.jpg'));
await sharp(path.join(dist,'favicon.svg')).resize(180,180).png().toFile(path.join(path.dirname(natalieOut),'apple-touch-icon.png'));


/* Cache Natalie portal artwork at build time, so browsers don't depend on hotlinks. */
const natalieAssets=path.join(path.dirname(natalieOut),'images');
await fs.mkdir(natalieAssets,{recursive:true});
let natalieHTML=await fs.readFile(natalieOut,'utf8');
const decodeHTML=s=>s.replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"');
const imageHeaders={'user-agent':'Mozilla/5.0 (compatible; Steelebird asset build)','accept':'image/jpeg,image/png,image/webp,image/gif,image/avif,image/*;q=0.8,*/*;q=0.5'};
const alternativePages={
 'Line, existing edition':['https://tramppress.com/product/line/'],
 'Tasmakat':['https://www.goodreads.com/book/show/100183616-tasmakat','https://www.fantasticfiction.com/n/rachel-neumeier/tasmakat.htm','https://www.abebooks.com/9798386597498/Tasmakat-Neumeier-Rachel/plp'],
 'The Bentway':['https://significantother.ca/work/igniting-the-urban-imagination','https://rgd.ca/articles/significant-other-develops-a-future-ready-website-for-the-bentway'],
 'Raw Signal Group':['https://significantother.ca/work/built-to-build-better-bosses/','https://officebureau.ca/work/built-to-build-better-bosses/'],
 'Tidings: An Anthology of New Irish Christmas Stories, existing edition':['https://www.lilliputpress.ie/products/tidings-an-anthology-of-new-irish-christmas-stories'],
 'Youth & Once Upon a Time in Dublin, existing edition':['https://www.lilliputpress.ie/products/youth'],
 'Rush Hour — Italian edition':['https://www.ibs.it/ora-di-punta-indagine-al-libro-nora-venturini/e/9788804678847','https://www.libreriauniversitaria.it/ora-punta-indagine-volante-venturini/libro/9788804678847'],
 'The Employee':['https://www.feltrinellieditore.it/opera/il-dipendente-1/','https://www.ibs.it/dipendente-libro-sebastiano-nata/e/9788807899508'],
 'San Patricio’s Battalion':['https://www.feltrinellieditore.it/opera/quelli-del-san-patricio/','https://www.ibs.it/quelli-del-san-patricio-libro-pino-cacucci/e/9788807890253'],
 'The Proxy War — Korean edition':['https://www.yes24.com/product/goods/140201564'],
 'When We Were Fireflies, existing edition':['https://masobebooks.com/ng/book/when-we-were-fireflies/'],
 'Sold Out':['https://dribbble.com/shots/23343201-Sold-Out-Branded-Illustration'],
 'Mulligan’s Grooming Co.':['https://dribbble.com/shots/24597947-Mulligan-s-Grooming-Co-Logo-System']
};
const alternativeImages={
 'Tasmakat':['https://covers.openlibrary.org/b/isbn/9798386597498-L.jpg?default=false','https://www.rachelneumeier.com/wp-content/uploads/Tasmakat-eBook-1.jpg'],
 'The Bentway':['https://craft-cms-s3.s3.amazonaws.com/assets/images/articles/Header%20Images/_metaImage/thebentwayframe_1.jpg'],
 'Line, existing edition':['https://i0.wp.com/tramppress.com/wp-content/uploads/2021/04/9781916291430.jpg?fit=320%2C500&ssl=1'],
 'Bob Dylan: Things Have Changed, existing edition':['https://images.penguinrandomhouse.com/cover/9781685892258'],
 'San Patricio’s Battalion':['https://www.ibs.it/images/9788807890253_0_0_536_0_75.jpg','https://covers.openlibrary.org/b/isbn/9788807031458-L.jpg?default=false'],
 'Rush Hour — Italian edition':['https://covers.openlibrary.org/b/isbn/9788804678847-L.jpg?default=false'],
 'The Employee':['https://covers.openlibrary.org/b/isbn/9788807899508-L.jpg?default=false'],
 'Tidings: An Anthology of New Irish Christmas Stories, existing edition':['https://covers.openlibrary.org/b/isbn/9781843518952-L.jpg?default=false'],
 'The Proxy War — Korean edition':['https://image.yes24.com/goods/140201564/XL']
};
function imageExt(b){
 if(b.length<1500)return null;
 if(b[0]===255&&b[1]===216&&b[2]===255)return 'jpg';
 if(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&b.readUInt32BE(16)>40&&b.readUInt32BE(20)>40)return 'png';
 if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return 'webp';
 if(/^GIF8[79]a$/.test(b.toString('ascii',0,6))&&b.readUInt16LE(6)>40&&b.readUInt16LE(8)>40)return 'gif';
 if(b.toString('ascii',4,8)==='ftyp'&&/avif|avis/.test(b.toString('ascii',8,16)))return 'avif';
 return null;
}
async function downloadImage(url){
 const res=await fetch(url,{headers:imageHeaders,redirect:'follow',signal:AbortSignal.timeout(6500)});
 if(!res.ok)throw Error('HTTP '+res.status);
 const len=Number(res.headers.get('content-length')||0);if(len>12000000)throw Error('oversize');
 const b=Buffer.from(await res.arrayBuffer());const ext=imageExt(b);
 if(!ext||b.length>12000000)throw Error('not usable image');
 return {b,ext};
}
async function pageImages(url){
 try{
 const r=await fetch(url,{headers:{'user-agent':imageHeaders['user-agent'],accept:'text/html'},signal:AbortSignal.timeout(6500)});
 if(!r.ok)return [];
 const h=await r.text();const out=[];
 for(const m of h.matchAll(/<meta\b[^>]*>/gi)){
  const t=m[0];if(!/(?:property|name)\s*=\s*["'](?:og:image(?::url)?|twitter:image)["']/i.test(t))continue;
  const a=t.match(/\bcontent\s*=\s*["']([^"']+)["']/i);
  if(a)out.push(new URL(decodeHTML(a[1]),r.url).href);
 }
 return out;
 }catch{return []}
}
// Keep one static AZURE example instead of loading a ten-megabyte animated GIF.
natalieHTML=natalieHTML.replace(/<article class="visual-card">(?:(?!<\/article>)[\s\S])*?AZ-LaunchVideo-Gallery\.gif(?:(?!<\/article>)[\s\S])*?<\/article>/,'');
const tags=[...natalieHTML.matchAll(/<img\b[^>]*>/g)].map(x=>x[0]);
const remote=tags.filter(t=>/\bsrc="https:\/\//.test(t));const assetReport=[];const replacements=new Map();
let imageCursor=0;
async function cacheWorker(){
 while(imageCursor<remote.length){
  const i=imageCursor++,tag=remote[i],src=decodeHTML(tag.match(/\bsrc="([^"]+)"/)[1]),alt=decodeHTML(tag.match(/\balt="([^"]+)"/)?.[1]||'image');
  const name=String(i+1).padStart(2,'0')+'-'+alt.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,58);
  let found=null,lastError='';
  const candidates=[src,...(alternativeImages[alt]||[])];
  if(alt==='San Patricio’s Battalion')candidates.reverse(); // avoid original back-cover thumbnail
  for(const candidate of [...new Set(candidates)]){
   try{found=await downloadImage(candidate);break}catch(e){lastError=String(e.message||e)}
  }
  if(!found)for(const page of alternativePages[alt]||[]){
   for(const candidate of await pageImages(page)){try{found=await downloadImage(candidate);break}catch(e){lastError=String(e.message||e)}}
   if(found)break;
  }
  if(found){
   const file=name+'.'+found.ext;await fs.writeFile(path.join(natalieAssets,file),found.b);
   replacements.set(tag,tag.replace(/\bsrc="[^"]+"/,'src="images/'+file+'"').replace(/\sloading="lazy"/g,'')+'');
   assetReport.push({alt,status:'local',file,bytes:found.b.length});
  }else{
   replacements.set(tag,tag.replace(/\sloading="lazy"/g,'').replace(/>$/,' referrerpolicy="no-referrer">'));
   assetReport.push({alt,status:'remote-fallback',error:lastError});
  }
 }
}
await Promise.all(Array.from({length:8},cacheWorker));
for(const [oldTag,newTag] of replacements)natalieHTML=natalieHTML.replace(oldTag,newTag);
// Do not leave failed external requests on the mobile page; keep a labeled slot for an unavailable book cover.
for(const a of assetReport.filter(x=>x.status==='remote-fallback')){
 if(a.alt==='Tasmakat'){
  natalieHTML=natalieHTML.replace(/<img\b[^>]*alt="Tasmakat"[^>]*>/,'<span class="unavailable-volume">Tasmakat</span>');
 }
}
// If the two Bentway assets are identical, retain the homepage example only.
const bentway=assetReport.filter(x=>x.alt==='The Bentway'&&x.status==='local');
if(bentway.length===2&&(await fs.readFile(path.join(natalieAssets,bentway[0].file))).equals(await fs.readFile(path.join(natalieAssets,bentway[1].file)))){
 natalieHTML=natalieHTML.replace(/<article class="visual-card">(?:(?!<\/article>)[\s\S])*?<h4>The Bentway<\/h4><p>Editorial &amp; event pages<\/p>(?:(?!<\/article>)[\s\S])*?<\/article>/,'');
}
natalieHTML=natalieHTML.replace('</style>','.unavailable-volume{flex:1;min-width:0;align-self:center;display:grid;place-items:center;height:70px;background:#dce3f4;color:#172348;overflow-wrap:anywhere;font-size:10px;line-height:1.15;text-align:center;padding:3px}</style>');
natalieHTML=natalieHTML.replace(/<img\b[^>]*>/g,(t,i)=>t.replace(/\sloading="(?:lazy|eager)"/g,'').replace(/>$/, ' loading="'+(i<10000?'eager':'lazy')+'" decoding="async">'));
natalieHTML=natalieHTML.replace("document.querySelectorAll('.visual-frame img,.book-img img').forEach(img=>{const fail=()=>{img.parentElement.classList.add('broken');img.remove()};img.addEventListener('error',fail,{once:true});if(img.complete&&!img.naturalWidth)fail()});", "document.querySelectorAll('main img').forEach(img=>{const fail=()=>{const parent=img.parentElement;if(parent.classList.contains('broken'))return;parent.classList.add('broken');if(parent.classList.contains('designer-intro')){parent.classList.remove('has-portrait');img.hidden=true;return;}img.style.display='none';if(!parent.querySelector('.fallback')){const span=document.createElement('span');span.className='fallback';span.textContent=img.alt;parent.appendChild(span);}};img.addEventListener('error',fail,{once:true});if(img.complete&&img.naturalWidth===0&&img.loading!=='lazy')fail();});");
natalieHTML=natalieHTML.replace('</style>','.spot-covers figure.broken,.trilogy-covers.broken{min-height:90px}.spot-covers .fallback,.trilogy-covers .fallback{font-size:11px;color:var(--muted);overflow-wrap:anywhere}.headshot[hidden]{display:none}.track{-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y}</style>');
await fs.writeFile(natalieOut,natalieHTML);
await fs.writeFile(path.join(natalieAssets,'status.json'),JSON.stringify(assetReport.sort((a,b)=>a.alt.localeCompare(b.alt))));
console.log('Natalie image cache:',assetReport.filter(a=>a.status==='local').length,'local,',assetReport.filter(a=>a.status!=='local').length,'remote fallbacks');


// Author dashboard: copy the verified portfolio assets into a separate author-specific folder.
const seanFrom=path.join(root,'steelebird/partners/sean-farrell-7k4m9q2v/index.html');
const seanOut=path.join(dist,'partners/sean-farrell-7k4m9q2v/index.html');
const seanAssets=path.join(path.dirname(seanOut),'images');
await fs.mkdir(seanAssets,{recursive:true});
let seanHTML=await fs.readFile(seanFrom,'utf8');
for(const m of [...seanHTML.matchAll(/<img\b[^>]*>/g)]){
 const tag=m[0];if(!/\bsrc="https:\/\//.test(tag))continue;
 const alt=decodeHTML(tag.match(/\balt="([^"]+)"/)?.[1]||'');
 const local=assetReport.find(x=>x.alt===alt&&x.status==='local');
 if(local){
  await fs.copyFile(path.join(natalieAssets,local.file),path.join(seanAssets,local.file));
  seanHTML=seanHTML.replace(tag,tag.replace(/\bsrc="[^"]+"/,'src="images/'+local.file+'"').replace(/>$/,' decoding="async">'));
 }else{
  console.log('Missing Seán portfolio asset:',alt);
  if(tag.includes('class="headshot"'))seanHTML=seanHTML.replace(tag,'').replace('designer-intro has-portrait','designer-intro');
  else seanHTML=seanHTML.replace(tag,'<span class="case-wordmark">'+alt.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>');
 }
}
await fs.writeFile(seanOut,seanHTML);
await fs.copyFile(path.join(path.dirname(natalieOut),'share-preview-v3.jpg'),path.join(path.dirname(seanOut),'share-preview.jpg'));
await fs.copyFile(path.join(path.dirname(natalieOut),'apple-touch-icon.png'),path.join(path.dirname(seanOut),'apple-touch-icon.png'));
if(/<img\b[^>]*src="https:/g.test(seanHTML))throw Error('Seán dashboard contains external image hotlinks');
console.log('Seán author dashboard ready');
// John's creative brief: reuse validated artwork and cache new publisher references.
const johnOut=path.join(dist,'partners/significant-other-8m4q7v2k/index.html');
const johnAssets=path.join(path.dirname(johnOut),'images');
await fs.mkdir(johnAssets,{recursive:true});
let johnHTML=(await fs.readFile(path.join(root,'steelebird/partners/john-ryan-8m4q7v2k/index.html'),'utf8')).replaceAll('/partners/john-ryan-8m4q7v2k/','/partners/significant-other-8m4q7v2k/');
const johnReport=[];
const johnTags=[...johnHTML.matchAll(/<img\b[^>]*>/g)].map(x=>x[0]).filter(t=>/\bsrc="https:\/\//.test(t));
// Fetch authentic screenshots from Apple's public product listings, not generated interface mockups.
const johnAppScreens=new Map();
async function appScreens(id){
 if(!johnAppScreens.has(id))johnAppScreens.set(id,(async()=>{
  const headers={'user-agent':'Mozilla/5.0','accept':'application/json,text/html,*/*'};
  try{
   const res=await fetch('https://itunes.apple.com/lookup?id='+id+'&country=us',{headers,signal:AbortSignal.timeout(9500)});
   if(res.ok){const obj=await res.json(),app=obj.results?.find(x=>String(x.trackId)===id);const urls=app?.screenshotUrls||[];if(urls.length>=2)return urls;}
  }catch(e){}
  // App Store HTML includes the real screenshots in its picture/source tags.
  try{
   const res=await fetch('https://apps.apple.com/us/app/id'+id,{headers,signal:AbortSignal.timeout(9500)});
   if(res.ok){
    const html=await res.text(),urls=[];
    for(const m of html.matchAll(/https:\/\/[^"\s<>]+\.mzstatic\.com\/image\/thumb\/[^"\s<>]+/g)){
     const u=decodeHTML(m[0]).replace(/\\u002F/g,'/').replace(/\\u0026/g,'&');
     if(!/Screenshot|AppScreenshot|PurpleSource/i.test(u))continue;
     if(/\d+x\d+[a-z]*\.(?:webp|jpg|png)/i.test(u)&&!urls.includes(u))urls.push(u);
    }
    return urls;
   }
  }catch(e){}
  return [];
 })());
 return johnAppScreens.get(id);
}
const johnReplacements=await Promise.all(johnTags.map(async(tag,i)=>{
 const src=decodeHTML(tag.match(/\bsrc="([^"]+)"/)[1]),alt=decodeHTML(tag.match(/\balt="([^"]+)"/)?.[1]||'image');
 const fileBase=String(i+1).padStart(2,'0')+'-'+alt.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,48);
 try {
 const cached=assetReport.find(a=>a.alt===alt&&a.status==='local');
 let input;
 if(cached)input=await fs.readFile(path.join(natalieAssets,cached.file));
 else{
  const appId=tag.match(/data-app-id="(\d+)"/)?.[1];
  const shotIndex=Number(tag.match(/data-shot-index="(\d+)"/)?.[1]||0);
  const screenshots=appId?await appScreens(appId):[];
  const urls=appId?(screenshots[shotIndex]?[screenshots[shotIndex]]:[]):tag.includes('data-page-image')?await pageImages(src):[src];
  for(const url of urls){try{const found=await downloadImage(url);input=found.b;break}catch(e){}}
  if(!input)throw Error('No image available');
 }
 const file=fileBase+'.webp';
 await sharp(input,{animated:false}).resize({width:950,height:950,fit:'inside',withoutEnlargement:true}).webp({quality:84}).toFile(path.join(johnAssets,file));
 johnReport.push({alt,status:'local',file});
 return [tag,tag.replace(/\bsrc="[^"]+"/,'src="images/'+file+'"').replace(/ data-page-image="true"/,'').replace(/>$/,' decoding="async">')];
 }catch(e){johnReport.push({alt,status:'unavailable',error:String(e.message)});return [tag,'<span class="reference-unavailable">'+alt.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>'];}
}));
for(const [oldTag,newTag] of johnReplacements)johnHTML=johnHTML.replace(oldTag,newTag);
johnHTML=johnHTML.replace('</style>','.reference-unavailable{font-size:11px;text-align:center;flex:1;color:var(--muted);overflow-wrap:anywhere;padding:5px}</style>');
await fs.writeFile(johnOut,johnHTML);
await fs.writeFile(path.join(johnAssets,'status.json'),JSON.stringify(johnReport));
await fs.copyFile(path.join(path.dirname(natalieOut),'share-preview-v3.jpg'),path.join(path.dirname(johnOut),'share-preview.jpg'));
await fs.copyFile(path.join(path.dirname(natalieOut),'apple-touch-icon.png'),path.join(path.dirname(johnOut),'apple-touch-icon.png'));
if(/<img\b[^>]*src="https:/g.test(johnHTML))throw Error('John portal has hotlinks');
console.log('John portal image report:',johnReport.filter(a=>a.status==='local').length,'cached;',johnReport.filter(a=>a.status!=='local').length,'unavailable');
// Fail the build if a catalog page references an asset that was not published.
for(const catalogOut of [janineOut,helenOut]){
const janineHtml=await fs.readFile(catalogOut,'utf8');
for(const match of janineHtml.matchAll(/(?:href|src)="(\/steelebird\/catalog-components\.(?:css|js))(?:\?[^"]*)?"/g)){
 const output=path.join(dist,match[1].slice(1));
 if(!(await fs.stat(output)).isFile())throw Error('Missing catalog component: '+output);
}
for(const asset of ['catalog-components.css','catalog-components.js']){
 if(!janineHtml.includes('/steelebird/'+asset))throw Error('Catalog component link missing: '+asset);
}
}
const asset=await fs.stat(path.join(dist,'endpapers/collection/03-ebony-marble.webp'));
if(asset.size<10000)throw Error('Endpaper asset is missing');
console.log('Steelebird standalone preview built');
