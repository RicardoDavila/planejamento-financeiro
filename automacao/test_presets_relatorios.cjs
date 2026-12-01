const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
(async()=>{
 const handlers={},env={window:{},document:{addEventListener:(k,v)=>handlers[k]=v,createElement:()=>({innerHTML:'',remove(){}})},setInterval(){},console,Date,Map};vm.createContext(env);for(const f of ['analise_financeira_core.js','relatorios_pessoais.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),env);
 const C=env.window.PFAnalysisMath;let context;env.window.PFPersonalAnalysis={reportContext:()=>context};const opener={dataset:{pfReports:'analysis'},closest:()=>({after(){}})};
 const checks=[];for(const today of ['2026-11-15','2027-01-02','2024-02-29']){
  context={owner:'fixture',page:'analysis',today,rows:[],filter:{from:today.slice(0,7)+'-01',to:C.monthEnd(today),person:'Todas',account:'Todas',auto:{}},plan:C.defaultPlan()};
  await handlers.click({target:{closest:q=>q==='[data-pf-reports]'?opener:null}});await handlers.click({target:{closest:q=>q==='button'?{dataset:{pfrKind:'cash'},hasAttribute:()=>false}:null}});
  const form={elements:{from:{value:'manual-from'},to:{value:'manual-to'}}},select=value=>handlers.change({target:{name:'preset',value,form}});
  const expected=today==='2026-11-15'?{today:['2026-11-15','2026-11-15'],week:['2026-11-09','2026-11-15'],month:['2026-11-01','2026-11-30'],quarter:['2026-10-01','2026-12-31'],semester:['2026-07-01','2026-12-31'],year:['2026-01-01','2026-12-31']}:today==='2027-01-02'?{today:['2027-01-02','2027-01-02'],week:['2026-12-27','2027-01-02'],month:['2027-01-01','2027-01-31'],quarter:['2027-01-01','2027-03-31'],semester:['2027-01-01','2027-06-30'],year:['2027-01-01','2027-12-31']}:{today:['2024-02-29','2024-02-29'],week:['2024-02-23','2024-02-29'],month:['2024-02-01','2024-02-29'],quarter:['2024-01-01','2024-03-31'],semester:['2024-01-01','2024-06-30'],year:['2024-01-01','2024-12-31']};
  for(const [preset,pair]of Object.entries(expected)){select(preset);assert.deepEqual([form.elements.from.value,form.elements.to.value],pair,today+' '+preset);checks.push({today,preset,from:pair[0],to:pair[1]});}
  form.elements.from.value='manual-from';form.elements.to.value='manual-to';select('custom');assert.equal(form.elements.from.value,'manual-from');assert.equal(form.elements.to.value,'manual-to');select('source');assert.deepEqual([form.elements.from.value,form.elements.to.value],[context.filter.from,context.filter.to]);
  await handlers.click({target:{closest:q=>q==='button'?{dataset:{},hasAttribute:k=>k==='data-pfr-close'}:null}});
 }
 console.log('44.6 PASS: 24 preset/custom/source checks, year boundary and leap day, actual UI event handlers.');
})().catch(e=>{console.error(e);process.exitCode=1});
