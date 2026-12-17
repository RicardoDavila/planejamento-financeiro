const fs=require('fs'),vm=require('vm');let source=fs.readFileSync(__dirname+'/test_planejamento_38.cjs','utf8');
const marker=' env.protecaoAutenticada=false;';if(!source.includes(marker))throw Error('Fixture original mudou.');
source=source.replace(marker,`
 env.crypto=crypto;env.TextEncoder=TextEncoder;env.Uint8Array=Uint8Array;env.Blob=Blob;
 let downloaded,resolveDownload,chooser,confirmRestore=false;
 env.URL={createObjectURL:blob=>{downloaded=blob;resolveDownload?.();return 'blob:fixture'},revokeObjectURL(){}};
 const originalCreate=env.document.createElement;env.document.createElement=tag=>{const el=originalCreate(tag);el.click=()=>{};if(tag==='input')chooser=el;return el;};
 window.confirm=()=>confirmRestore;
 const click=marker=>root.events.click({target:{closest:()=>({dataset:{},matches:q=>q===marker})}});
 assert(root.innerHTML.includes('data-pa-restore'));assert(root.innerHTML.includes('data-pa-previous'));
 const done=new Promise(resolve=>resolveDownload=resolve);click('[data-pa-export]');await done;const file=await downloaded.text();const backup=JSON.parse(file);assert.equal(backup.format,'pf-planning-backup');assert.equal(backup.record.owner,'fixture');
 await store.change('fixture',p=>{p.goals[0].current=123;return p;});const changed=JSON.stringify(await store.read('fixture'));
 click('[data-pa-restore]');chooser.files=[{size:file.length,text:async()=>file}];await chooser.events.change();assert.equal(JSON.stringify(await store.read('fixture')),changed);
 confirmRestore=true;click('[data-pa-restore]');chooser.files=[{size:file.length,text:async()=>file}];await chooser.events.change();const restored=await store.read('fixture');assert.equal(restored.data.goals[0].current,10000);assert.equal(restored.recoveryBackup.record.data.goals[0].current,123);assert.equal(JSON.stringify(env.transacoes),financial);
 const previous=new Promise(resolve=>resolveDownload=resolve);click('[data-pa-previous]');await previous;const previousFile=JSON.parse(await downloaded.text());assert.equal(previousFile.record.data.goals[0].current,123);
 const frozen=JSON.stringify(restored);click('[data-pa-restore]');chooser.files=[{size:8,text:async()=>'{broken'}];await chooser.events.change();assert.equal(JSON.stringify(await store.read('fixture')),frozen);
 console.log('PASS interface backup: botões reais da página, exportação, selecionar arquivo, cancelar, confirmar, recarregar fichas, baixar posição anterior, erro e lançamentos preservados; DOM/arquivo simulados.');
`+marker);
vm.runInNewContext(source,{require,__dirname,console,process,setImmediate,crypto:require('crypto').webcrypto,TextEncoder,Uint8Array,Blob});
