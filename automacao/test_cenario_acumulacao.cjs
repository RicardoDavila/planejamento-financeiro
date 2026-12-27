const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),e={window:{}};vm.createContext(e);for(const n of ['meses_multiplos.js','analise_financeira_core.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+n,'utf8'),e);const C=e.window.PFAnalysisMath;
assert.equal(C.futureValue(200000,50000,12,0).value,800000);assert.equal(C.futureValue(200000,50000,12,0).interest,0);
const source=C.accumulationScenarioSource({reserveDetails:{confirmed:true,current:350000},mean:{confirmed:true,capacity:50000}});assert.equal(source.initial,350000);assert.equal(source.deposit,50000);assert(source.depositOrigin.includes('antes'));
const missing=C.accumulationScenarioSource({reserveDetails:{confirmed:false,current:350000},mean:{confirmed:false,capacity:50000}});assert.equal(missing.initial,null);assert.equal(missing.deposit,null);
const zero=C.accumulationScenarioSource({reserveDetails:{confirmed:true,current:0},mean:{confirmed:true,capacity:0}});assert.equal(zero.initial,0);assert.equal(zero.deposit,0);
assert.equal(C.accumulationTarget(350000,50000,1500000).months,23);assert.equal(C.accumulationTarget(1500000,null,1500000).months,0);assert.equal(C.accumulationTarget(2000000,0,1500000).months,0);
for(const target of [null,0,-1,NaN])assert.equal(C.accumulationTarget(0,50000,target).months,null);for(const deposit of [null,0,-1])assert.equal(C.accumulationTarget(350000,deposit,1500000,1).months,null);
assert.equal(C.accumulationTarget(0,1,601,0).months,null);assert.equal(C.accumulationTarget(0,1,600,0).months,600);
// Checagem independente: capitalização mensal em reais e aporte no fim do mês.
for(const rate of [0,.5,1,10]){let value=3500,n=0;while(value<15000&&n<600){value=value*(1+rate/100)+500;n++;}const t=C.accumulationTarget(350000,50000,1500000,rate);assert.equal(t.months,n);assert(C.futureValue(350000,50000,n,rate).value>=1500000);if(n>1)assert(C.futureValue(350000,50000,n-1,rate).value<1500000);}
assert.equal(C.accumulationTarget(0,1,Number.MAX_SAFE_INTEGER,1).months,null);assert.equal(C.accumulationTarget(0,500,1000,11).months,null);
console.log('PASS cenário: fonte oficial/capacidade/ausência/zero, FV8000 sem rendimento, meta23, zero meses, limites e juros compostos independentes.');
