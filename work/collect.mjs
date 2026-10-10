import fs from 'node:fs';
const base='https://www.texascsa.org';
const clean=s=>s.replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\u200b/g,'').trim();
const pages={};
for(const route of ['/','/about-1','/team','/join-us']){const r=await fetch(base+route);const html=await r.text();pages[route]={html,text:[...html.matchAll(/<(?:p|h[1-6])\b[^>]*>([\s\S]*?)<\/(?:p|h[1-6])>/g)].map(m=>clean(m[1])).filter(Boolean)};}
const profiles=[...new Set([...pages['/team'].html.matchAll(/href="(https:\/\/www.texascsa.org\/team\/[^"#]+)"/g)].map(m=>m[1]))];
for(const url of profiles){const html=await (await fetch(url)).text();pages[url.replace(base,'')]={html,text:[...html.matchAll(/<(?:p|h[1-6])\b[^>]*>([\s\S]*?)<\/(?:p|h[1-6])>/g)].map(m=>clean(m[1])).filter(Boolean)};}
fs.writeFileSync('work/pages.json',JSON.stringify(pages));
console.log(JSON.stringify(Object.fromEntries(Object.entries(pages).map(([k,v])=>[k,v.text])),null,2));
