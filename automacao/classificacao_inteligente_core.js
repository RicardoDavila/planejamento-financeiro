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
// Description completion is independent of reference catalogues: reuse text only.
function nearWord(a,b){
 if(a===b||b.startsWith(a))return true;
 if(a.length<4||Math.abs(a.length-b.length)>1)return false;
 let i=0,j=0,edits=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++edits>1)return false;if(a.length>=b.length)i++;if(b.length>=a.length)j++;}
 return edits+(a.length-i)+(b.length-j)<=1;
}
function descriptions(rows,{description='',type='',editId=''}={}){
 const query=String(description),q=normalize(query),words=q.split(' ').filter(w=>w.length>=2&&!/^\d+$/.test(w)&&!stop.has(w));
 const out={suggestions:[],omitted:0};if(query.length>500||q.length<2||!words.length||!['Despesa','Receita','Investimentos'].includes(type))return out;
 const groups=new Map(),seen=new Set();
 for(const row of rows||[]){
  if(!row||seen.has(row)||row.tipo!==type||editId!==''&&editId!=null&&String(row.id)===String(editId))continue;seen.add(row);
  if(row.deleted===true||row.excluido===true||row.cancelado===true||['cancelado','cancelada','excluido','excluida'].includes(normalize(row.status)))continue;
  const d=String(row.descricao??'').trim(),n=normalize(d);if(d.length>500||!tokens(n).length||['sem descricao','sem rubrica','nao classificado'].includes(n))continue;
  const rw=n.split(' ');let rank=q===n?4:n.startsWith(q)?3:n.includes(q)?2:words.every(w=>rw.some(r=>nearWord(w,r)))?1:0;if(!rank)continue;
  if(!groups.has(d))groups.set(d,{description:d,count:0,rank});groups.get(d).count++;
 }
 const ranked=[...groups.values()].sort((a,b)=>b.rank-a.rank||b.count-a.count||a.description.localeCompare(b.description));
 out.omitted=Math.max(0,ranked.length-6);out.suggestions=ranked.slice(0,6).map(({rank,...s})=>({...s,match:rank===4?'exact':rank===3?'prefix':rank===2?'contains':'similar'}));return out;
}
// Vigência apenas para sugestões de novas despesas. Nunca altera o histórico.
const officeStart='2027-01-01';
const officeNames=['IPTU Escritório','Parcelamento IPTU Escritório I','Parcelamento IPTU Escritório II','Condomínio Escritório'];
const officeKey=t=>[t.categoria,t.subItem,t.descricao].map(normalize).join('|');
const formerOffice=new Set([
 'despesas familia pai|iptu|iptu escritorio pai',
 ...['1','2','i','ii'].map(n=>'despesas familia pai|iptu|parcelamento iptu escritorio pai '+n),
 'despesas familia pai|condominio|condominio escritorio pai',
 'empresa|condominio|condominio do escritorio','empresa|iptu|iptu do escritorio','empresa|luz|luz escritorio'
]);
function officeRule(description,due,type,editId){
 if(type!=='Despesa'||editId||!/^\d{4}-\d\d-\d\d$/.test(due)||due<officeStart)return null;
 const index=officeNames.findIndex(name=>normalize(name)===normalize(description));
 return index<0?null:{category:'EMPRESA',subItem:index===3?'Condomínio':'IPTU',description:officeNames[index]};
}
function officeHistory(rows,due,type,editId){
 if(!officeRule(officeNames[0],due,type,editId))return rows;
 return rows.filter(t=>t?.tipo!=='Despesa'||(!formerOffice.has(officeKey(t))&&
  !(officeRule(t.descricao,due,type,editId)&&!(t.vencimento>=officeStart))));
}
function officeOptions(rows,params){
 const {due,type,editId,description}=params,history=officeHistory(rows,due,type,editId);
 const out=descriptions(history,params),q=normalize(description);
 if(history===rows||q.length<2)return out;
 const choices=officeNames.filter(name=>normalize(name).includes(q)&&!out.suggestions.some(s=>normalize(s.description)===normalize(name)));
 out.suggestions.unshift(...choices.map(description=>({description,rule:true})));
 out.omitted+=Math.max(0,out.suggestions.length-6);out.suggestions.length=Math.min(6,out.suggestions.length);
 return out;
}
function officeReview(rows,due,description,type,editId){
 const rule=officeRule(description,due,type,editId);
 if(!rule)return [];
 return rows.filter(t=>t.tipo==='Despesa'&&!t.deleted&&!t.excluido&&!t.cancelado&&t.vencimento>=officeStart&&
  normalize(t.categoria)==='empresa'&&normalize(t.subItem)===normalize(rule.subItem)&&
  (rule.subItem==='IPTU'?t.vencimento.slice(0,4)===due.slice(0,4):t.vencimento.slice(0,7)===due.slice(0,7))&&
  (officeRule(t.descricao,due,type,editId)||formerOffice.has(officeKey(t))));
}

function officeEnabled(rows){
 return rows.some(t=>t?.tipo==='Despesa'&&t.vencimento?.startsWith?.('2026-')&&formerOffice.has(officeKey(t)));
}
window.PFEntryClassifier={suggest,normalize,descriptions,officeRule,officeHistory,officeOptions,officeReview,officeEnabled};
})();
