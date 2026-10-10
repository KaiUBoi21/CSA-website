import fs from 'node:fs';
const pages=JSON.parse(fs.readFileSync('work/pages.json')); fs.mkdirSync('dist/assets',{recursive:true});
const attr=(s,k)=>s.match(new RegExp('(?:^|\\s)'+k+'="([^"]*)"'))?.[1]||'';
const images=s=>[...s.matchAll(/<img\b[^>]*>/g)].map(m=>({src:attr(m[0],'src'),alt:attr(m[0],'alt')}));
const home=images(pages['/'].html);const gallery=[...new Set([...pages['/'].html.matchAll(/"mediaUrl":"([^" ]+~mv2\.[^"]+)"/g)].map(m=>m[1]))];
const assets={};
async function save(src){const match=src.match(/(?:media\/)?([a-f0-9]+_[a-f0-9]+~mv2\.[a-z]+)/);if(!match)return src;const id=match[1];if(assets[id])return assets[id];const path='assets/'+id;assets[id]=path;const r=await fetch('https://static.wixstatic.com/media/'+id);if(!r.ok)throw Error(id);fs.writeFileSync('dist/'+path,Buffer.from(await r.arrayBuffer()));return path;}
const data={home:[],gallery:[],profiles:[],about:[]};
data.home=await Promise.all(home.filter((v,i,a)=>a.findIndex(x=>x.alt===v.alt&&x.src.split('/v1')[0]===v.src.split('/v1')[0])===i).map(async v=>({...v,src:await save(v.src)})));
data.gallery=await Promise.all(gallery.map(async v=>await save(v)));
data.about=await Promise.all(images(pages['/about-1'].html).slice(1,-1).map(async v=>({...v,src:await save(v.src)})));
data.profiles=await Promise.all(Object.entries(pages).filter(([k])=>k.startsWith('/team/')).map(async([url,p])=>({url,text:p.text.slice(0,p.text.indexOf('Media Kit')).filter(t=>t!=='&#8203;'),images:await Promise.all(images(p.html).slice(1,-1).map(async v=>({...v,src:await save(v.src)})))})));
fs.writeFileSync('work/assets.json',JSON.stringify(data));console.log(JSON.stringify(data,null,2));
