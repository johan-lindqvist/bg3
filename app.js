{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('.stack').forEach(t=>{const h=$$('th',t).map(x=>x.textContent);$$('tbody tr',t).forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]))});
let got={};try{got=JSON.parse(localStorage.getItem('bg3-found'))||{}}catch{}
let act='1';
const names={bard:'Main character',karlach:'Karlach',laezel:'Lae’zel',shadowheart:'Shadowheart'};
// The old fire Sorcerer tab is left out of the item search
const src=$$('.view:not(#v-fire) .item').map(e=>({e,who:names[e.closest('.view').id.slice(2)]}));
const paint=()=>$$('.item').forEach(e=>{const g=!!got[e.dataset.k];e.classList.toggle('got',g);$('.tick',e).setAttribute('aria-pressed',g)});
const list=()=>{const q=$('#q').value.trim().toLowerCase(),L=$('#list');L.textContent='';let n=0;
 for(const {e,who} of src){if(act!=='0'&&e.dataset.act!==act)continue;if(q&&!(who+' '+e.textContent).toLowerCase().includes(q))continue;
  const c=e.cloneNode(true);$('.slot',c).textContent=who+' · '+$('.slot',c).textContent+(act==='0'?' · Act '+e.dataset.act:'');L.append(c);n++}
 $('#count').textContent=n?n+(n===1?' item':' items'):'No items match. Try another word or All acts.';paint()};
document.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t)return;
 if(t.matches('.tick')){const k=t.parentElement.dataset.k;if(got[k])delete got[k];else got[k]=1;try{localStorage.setItem('bg3-found',JSON.stringify(got))}catch{}paint()}
 else if(t.dataset.to)document.getElementById(t.dataset.to).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 else if(t.dataset.a){act=t.dataset.a;$$('#acts button').forEach(b=>b.setAttribute('aria-pressed',b===t));list()}});
$('#q').addEventListener('input',list);
const route=()=>{const h=location.hash.slice(1),id=h==='sorlock'?'shadowheart':h,v=document.getElementById('v-'+id)?id:'party';
 $$('.view').forEach(x=>x.hidden=x.id!=='v-'+v);
 $$('.top a').forEach(a=>{const on=a.hash==='#'+v;if(on){a.setAttribute('aria-current','page');a.parentElement.scrollLeft=a.offsetLeft-60}else a.removeAttribute('aria-current')});scrollTo(0,0)};
addEventListener('hashchange',route);
list();
route();
}
