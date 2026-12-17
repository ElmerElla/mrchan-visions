import {existsSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const dist=new URL('./dist/',import.meta.url), dir=new URL('projects/',dist);
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const entries=(existsSync(dir)?readdirSync(dir,{withFileTypes:true}):[]).filter(e=>e.isDirectory()).map(({name:slug})=>{
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug));
  const folder=new URL(slug+'/',dir);
  const {title,description,date}=JSON.parse(readFileSync(new URL('project.json',folder),'utf8'));
  assert(typeof title==='string'&&title.trim()&&typeof description==='string'&&description.trim());
  assert(typeof date==='string'&&/^\d{4}-\d\d-\d\d$/.test(date)&&new Date(date).toISOString().slice(0,10)===date);
  assert(existsSync(new URL('index.html',folder)));
  return {title,description,date,slug};
}).sort((a,b)=>b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug));
const html=entries.length?'<ol class="entries">'+entries.map(({title,description,date,slug})=>{
  const href='/projects/'+slug+'/';
  return '<li class="entry"><time datetime="'+date+'">'+date.replaceAll('-','.')+'</time><div><h2><a href="'+href+'">'+escape(title)+'</a></h2><p>'+escape(description)+'</p></div><a class="action" href="'+href+'" aria-label="查看作品：'+escape(title)+'">查看作品</a></li>';
}).join('')+'</ol>':'<p class="empty">暂无作品。</p>';
writeFileSync(new URL('index.html',dist),readFileSync(new URL('./page.html',import.meta.url),'utf8').replace('{{entries}}',()=>html));
