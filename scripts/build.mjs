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

const natalieFrom=path.join(root,'steelebird/partners/natalie-six-weeks-6v9q3k8m/index.html');
const natalieOut=path.join(dist,'partners/natalie-six-weeks-6v9q3k8m/index.html');
await fs.mkdir(path.dirname(natalieOut),{recursive:true});
await fs.copyFile(natalieFrom,natalieOut);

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
