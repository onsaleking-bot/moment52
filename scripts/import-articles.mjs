// Explicit offline import. Run with a reviewed manifest outside the public repo.
import fs from 'node:fs';
import path from 'node:path';
const base='https://moment52.vercel.app';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugOK=s=>typeof s==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const [manifestArg,flag]=process.argv.slice(2);
if(!manifestArg||flag!=='--approved')throw Error('Usage: node scripts/import-articles.mjs /private/manifest.json --approved');
const manifest=path.resolve(manifestArg), root=path.dirname(manifest), items=JSON.parse(fs.readFileSync(manifest,'utf8'));
if(!Array.isArray(items)||!items.length)throw Error('Manifest must be a nonempty array');
const seen=new Set();
const prepared=items.map(a=>{
 if(!slugOK(a.slug)||seen.has(a.slug))throw Error('Invalid or duplicate slug');
 seen.add(a.slug);
 if(a.status!=='approved'||a.author_approved!==true)throw Error('Missing explicit approval: '+a.slug);
 for(const k of ['title','author','description','source_version','published_at','file'])if(typeof a[k]!=='string'||!a[k].trim())throw Error('Missing '+k);
 if(!['unknown','existence','disentanglement','art-of-being'].includes(a.collection)||!['zh-Hant','en'].includes(a.language)||!/^\d{4}-\d{2}-\d{2}$/.test(a.published_at)||!Number.isFinite(Date.parse(a.published_at)))throw Error('Invalid metadata');
 const input=fs.realpathSync(path.resolve(root,a.file));if(!input.startsWith(fs.realpathSync(root)+path.sep)||!input.endsWith('.md'))throw Error('Invalid manuscript path');
 const body=fs.readFileSync(input,'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/,'').trim();
 if(!body)throw Error('Empty article');
 const target=path.resolve('public/journal',a.slug,'index.html');if(fs.existsSync(target))throw Error('Existing article; review manually: '+a.slug);
 const html=body.split(/\r?\n\s*\r?\n/).map(block=>block.split(/\r?\n/).map(line=>{const m=line.match(/^(#{1,6})\s+(.+)$/);return m?'<h'+Math.min(6,m[1].length+1)+'>'+esc(m[2])+'</h'+Math.min(6,m[1].length+1)+'>':'<p>'+esc(line)+'</p>'}).join('')).join('');
 const url=base+'/journal/'+a.slug+'/';
 return {a,target,url,html:'<!doctype html><html lang="'+esc(a.language)+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(a.title)+'｜52!</title><meta name="description" content="'+esc(a.description)+'"><link rel="canonical" href="'+url+'"><meta property="og:title" content="'+esc(a.title)+'"><meta property="og:description" content="'+esc(a.description)+'"><style>body{background:#f3f1ea;color:#171717;font:18px/1.9 system-ui,sans-serif;margin:0}main,nav{max-width:720px;margin:auto;padding:24px}h1{font-size:clamp(32px,6vw,56px);line-height:1.2}a{color:inherit}small{color:#666}</style></head><body><nav><a href="/">52! / Museum</a> · <a href="/journal/">Journal</a> · <a href="/library/">Library</a></nav><main><small>'+esc(a.collection)+'</small><h1>'+esc(a.title)+'</h1><p>'+esc(a.author)+' · '+esc(a.published_at)+'</p>'+html+(a.discussion_question?'<h2>延伸思考</h2><p>'+esc(a.discussion_question)+'</p>':'')+'<p><a href="/journal/">返回文章目錄</a></p></main></body></html>'};
});
const indexPath='public/journal/index.html', sitemapPath='public/sitemap.xml';
let index=fs.readFileSync(indexPath,'utf8'), sitemap=fs.readFileSync(sitemapPath,'utf8');
if(!index.includes('</main>')||!sitemap.includes('</urlset>'))throw Error('Missing index insertion point');
for(const {a,target,url,html} of prepared){fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html,{flag:'wx'});index=index.replace('</main>','<article><h2><a href="/journal/'+a.slug+'/">'+esc(a.title)+'</a></h2><p>'+esc(a.description)+'</p></article></main>');sitemap=sitemap.replace('</urlset>','<url><loc>'+url+'</loc></url></urlset>');}
fs.writeFileSync(indexPath,index);fs.writeFileSync(sitemapPath,sitemap);
console.log('Imported '+prepared.length+' approved articles. Review generated files before committing.');
