 // Extra02: reuse the existing person scope and native filters; never edit records.
 if(!window.PFPersonScope)window.PFPersonScope={kind:r=>String(r?.tipoPessoa||'Não classificado').trim().toUpperCase(),selected:()=>document.getElementById('desktop-person')?.value||'Todas',matches(r){return this.selected()==='Todas'||this.kind(r)===this.selected().trim().toUpperCase()},apply(rows){return rows.filter(r=>this.matches(r))}};
 const personLabel=document.createElement('label');personLabel.id='pm-person-label';
 const personTitle=document.createElement('span');personTitle.textContent='Tipo de pessoa';
 const personSelect=document.createElement('select');personSelect.id='desktop-person';
 for(const [value,text] of [['Todas','Todas'],['PF','PF'],['PJ','PJ'],[window.PFPersonScope?.kind({})||'Não classificado','Não classificado']]){
  const option=document.createElement('option');option.value=value;option.textContent=text;personSelect.append(option);
 }
 personLabel.append(personTitle,personSelect);el('q').closest('.search').before(personLabel);
 personSelect.addEventListener('change',()=>{limit=30;window.renderTable();});
