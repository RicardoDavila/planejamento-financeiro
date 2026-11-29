/* IA-04: local evidence only; never changes records or reference catalogues. */
(()=>{'use strict';
const normalize=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\s+/g,' ').trim();
const stop=new Set('a o as os de da do das dos e em no na nos nas para por com um uma del la el los las y en the of and in to for payment pagamento recebimento compra'.split(' '));
const tokens=s=>[...new Set(normalize(s).split(' ').filter(w=>w.length>=3&&!/^\d+$/.test(w)&&!stop.has(w)))];
function references(values){const exact=new Set(values.map(String)),map=new Map();for(const s of exact){const k=normalize(s);if(!map.has(k))map.set(k,[]);map.get(k).push(s);}return raw=>{const text=String(raw??'').trim();if(exact.has(text))return text;const found=map.get(normalize(text));return found?.length===1?found[0]:null;};}
function suggest(rows,{description='',type='',editId='',categories=[],subItems=[]}={}){
 const query=String(description),q=normalize(query),qt=tokens(q),out={mode:'none',suggestions:[],ambiguous:false,pairCount:0,omittedPairs:0,matchedCount:0,unavailableCount:0};
 if(query.length>500||q.length<3||!qt.length||['sem descricao','sem rubrica','nao classificado'].includes(q)){out.mode='short';return out;}
 if(!['Despesa','Receita','Investimentos'].includes(type))return out;
 const category=references(categories),subItem=references(subItems),candidates=[],seen=new Set();
 for(const row of rows||[]){if(!row||seen.has(row)||row.tipo!==type||editId!==''&&editId!=null&&String(row.id)===String(editId))continue;seen.add(row);
  if(row.deleted===true||row.excluido===true||row.cancelado===true||['cancelado','cancelada','excluido','excluida'].includes(normalize(row.status)))continue;
  const d=String(row.descricao??''),n=normalize(d),rt=tokens(n);if(d.length>500||!rt.length||['sem descricao','sem rubrica','nao classificado'].includes(n)||!String(row.categoria||'').trim()||['geral','sem rubrica','nao classificado'].includes(normalize(row.categoria)))continue;
  const exact=q===n,overlap=qt.filter(w=>rt.includes(w)).length,score=2*overlap/(qt.length+rt.length);
  if(!exact&&!(score>=2/3&&(overlap>=2||qt.length===1&&rt.length===1&&overlap===1)))continue;
  const cat=category(row.categoria),sub=subItem(row.subItem||'');if(cat===null||sub===null){out.unavailableCount++;continue;}
  candidates.push({row,category:cat,subItem:sub,exact,score:exact?1:score});
 }
 const exact=candidates.some(c=>c.exact),used=candidates.filter(c=>!exact||c.exact),groups=new Map();out.mode=used.length?(exact?'exact':'similar'):'none';out.matchedCount=used.length;
 for(const c of used){const key=JSON.stringify([c.category,c.subItem]);if(!groups.has(key))groups.set(key,{category:c.category,subItem:c.subItem,count:0,score:0,sources:[]});const g=groups.get(key);g.count++;g.score=Math.max(g.score,c.score);const d=String(c.row.descricao);if(!g.sources.some(s=>s.description===d)&&g.sources.length<3)g.sources.push({description:d,category:String(c.row.categoria),subItem:String(c.row.subItem||'')});}
 const ranked=[...groups.values()].sort((a,b)=>b.score-a.score||b.count-a.count||a.category.localeCompare(b.category)||a.subItem.localeCompare(b.subItem));
 out.pairCount=ranked.length;out.ambiguous=ranked.length>1;out.omittedPairs=Math.max(0,ranked.length-3);out.suggestions=ranked.slice(0,3);return out;
}
window.PFEntryClassifier={suggest,normalize};
})();
