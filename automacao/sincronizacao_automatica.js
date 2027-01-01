        function pfCanonicoSync(valor) {
            if (Array.isArray(valor)) return valor.map(pfCanonicoSync);
            if (valor && typeof valor === 'object') return Object.fromEntries(Object.keys(valor).sort().map(k=>[k,pfCanonicoSync(valor[k])]));
            return valor;
        }
        function pfDadosFinanceirosIguais(a,b) {
            const campos=['transacoes','rubricas_ocultas','subitens_ocultos','rubricas_extras','subitens_extras','lixeira','data_abertura_projeto','reserva_emergencia'];
            const compararLinha=t=>{const c={...t};if(c.tipo==='Despesa'&&!c.dataPg&&['Pendente','A Vencer','Vencido'].includes(c.status)){delete c.status;delete c.idStatus;}return c;};
            const selecionar=p=>Object.fromEntries(campos.map(k=>[k,k==='transacoes'?[...(p?.[k]||[])].map(compararLinha).sort((x,y)=>String(x.id).localeCompare(String(y.id))):p?.[k]??(k==='data_abertura_projeto'?'':k==='reserva_emergencia'?null:[])]));
            return JSON.stringify(pfCanonicoSync(selecionar(a)))===JSON.stringify(pfCanonicoSync(selecionar(b)));
        }
        async function pfConfirmarCopiasIguais(remote) {
            // Só reconcilia automaticamente se TODOS os dados financeiros coincidirem.
            const local=coletarPacoteNuvem();
            if (!remote?.updated_at || !pfDadosFinanceirosIguais(local,remote.payload)) return false;
            const historico=[...(remote.payload.historico||[]),...(local.historico||[])];
            const unicos=new Map(historico.map(h=>[JSON.stringify(pfCanonicoSync(h)),h]));
            const combinado=[...unicos.values()].sort((a,b)=>String(b.data||'').localeCompare(String(a.data||'')));
            const anterior=localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO)||'';
            localStorage.setItem(CHAVE_HISTORICO,JSON.stringify(combinado));
            localStorage.setItem(CHAVE_ULTIMA_SINCRONIZACAO,remote.updated_at);
            try {
                // O envio existente ainda verifica a versão e usa PATCH condicional.
                await salvarPacoteNuvem();
                return true;
            } catch(error) {
                if (localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO)===remote.updated_at) {
                    if(anterior)localStorage.setItem(CHAVE_ULTIMA_SINCRONIZACAO,anterior);
                    else localStorage.removeItem(CHAVE_ULTIMA_SINCRONIZACAO);
                }
                throw error;
            }
        }
        function pfEdicaoPagamento(){return !!window.PFQuickDate?.editing?.()||!!window.PFMonthlyRepeatUI?.editing?.();}
        function pfVersaoLeitura(){
            return JSON.stringify([window.PFQuickDate?.revision?.()||0,
                localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO),
                localStorage.getItem('pf_alteracao_token'),
                typeof CHAVE_BANCO_MESTRE==='string'?localStorage.getItem(CHAVE_BANCO_MESTRE):null]);
        }
        function pfChecarLeitura(version){
            if(pfEdicaoPagamento()||version!==pfVersaoLeitura())
                throw Error('Consulta interrompida porque houve edição ou mudança da base. Confira a baixa.');
        }
        let pfAtualizacaoAoRetornar=null;
        async function pfVerificarNuvemAoRetornar() {
            if(pfEdicaoPagamento()||document.hidden||document.body.classList.contains('auth-pendente'))return;
            if(pfAtualizacaoAoRetornar)return pfAtualizacaoAoRetornar;
            const operation=(async()=>{
                try {
                    await pfSincronizarConta();
                    if(pfEdicaoPagamento())return;
                    popularSelectsDinamicos();renderTable();atualizarPainelGerencial();atualizarInfoBanco();verificarContasVencendoHoje();
                }catch(error){atualizarStatusNuvem('Falha na sincronização automática: '+error.message);}
            })();
            pfAtualizacaoAoRetornar=operation;
            try{await operation;}finally{pfAtualizacaoAoRetornar=null;}
        }
        document.addEventListener('visibilitychange',pfVerificarNuvemAoRetornar);
        window.addEventListener('offline',()=>atualizarStatusNuvem('Aguardando conexão'));
        window.addEventListener('online',pfVerificarNuvemAoRetornar);
        window.addEventListener('focus',pfVerificarNuvemAoRetornar);

        function pfConciliarLancamentos(base,local,remoto,escolher){
            const conflito=motivo=>{throw Error('Conflito a resolver. '+motivo);};
            const chave=v=>JSON.stringify(pfCanonicoSync(v));
            function indice(p){
                if(!Array.isArray(p?.transacoes)||!Array.isArray(p.lixeira??[]))conflito('Cópia inválida.');
                const mapa=new Map();
                for(const t of p.transacoes){
                    const id=String(t?.id??'').trim();
                    if(!id||!['string','number'].includes(typeof t.id)||mapa.has(id))conflito('Identificador ausente ou repetido.');
                    mapa.set(id,t);
                }
                return mapa;
            }
            const [b,l,r]=[base,local,remoto].map(indice);
            const iguais=(a,c)=>a===c||!!(a&&c&&pfDadosFinanceirosIguais({transacoes:[a]},{transacoes:[c]}));
            const saida={...local,transacoes:[]};
            for(const campo of ['rubricas_ocultas','subitens_ocultos','rubricas_extras','subitens_extras','data_abertura_projeto','reserva_emergencia']){
                const valor=p=>p[campo]??(campo==='data_abertura_projeto'?'':campo==='reserva_emergencia'?null:[]);
                const [x,y,z]=[base,local,remoto].map(p=>chave(valor(p)));
                if(y!==z&&x!==z){
                    if(x!==y)conflito('Configurações financeiras divergentes.');
                    saida[campo]=valor(remoto);
                }
            }
            for(const campo of ['lixeira','historico']){
                const lista=p=>p[campo]||[];
                const todos=new Map([...lista(local),...lista(remoto)].map(v=>[chave(v),v]));
                if(campo==='lixeira'){
                    const lados=[local,remoto].map(p=>new Set(lista(p).map(chave)));
                    for(const v of lista(base))if(lados.some(s=>!s.has(chave(v))))todos.delete(chave(v));
                }
                saida[campo]=[...todos.values()];
            }
            for(const id of new Set([...l.keys(),...r.keys(),...b.keys()])){
                const x=b.get(id),y=l.get(id),z=r.get(id);
                for(const [p,t] of [[local,y],[remoto,z]]){
                    if(x&&!t&&!(p.lixeira||[]).some(v=>String(v.item?.id)===id&&!(base.lixeira||[]).some(a=>chave(a)===chave(v))))
                        conflito('Exclusão sem registro na lixeira. Confira o lançamento '+id+'.');
                }
                let t;
                if(iguais(y,z)||iguais(x,z))t=y;
                else if(iguais(x,y))t=z;
                else{
                    const campos=[...new Set([...Object.keys(y||{}),...Object.keys(z||{})])].filter(k=>chave(y?.[k])!==chave(z?.[k]));
                    const resumo=v=>v?campos.map(k=>k+' = '+(chave(v[k])??'ausente')).join('\n'):'Excluído';
                    const escolha=escolher('Conflito a resolver no lançamento '+id+'\n\n1 — Neste dispositivo\n'+resumo(y)+'\n\n2 — Na nuvem\n'+resumo(z)+'\n\nDigite 1 ou 2. Cancelar mantém as duas cópias.');
                    if(escolha!=='1'&&escolha!=='2')conflito('Nenhuma escolha aplicada.');
                    t=escolha==='1'?y:z;
                }
                if(t)saida.transacoes.push(t);
            }
            return saida;
        }
        function pfBackupConciliacao(owner,local,remote){
            if(!owner||owner!==pfIdContaSync())throw Error('Confirme a conta antes de sincronizar.');
            const k='pf_backup_conciliacao_v1:'+owner;
            const texto=JSON.stringify({owner,local,remote});
            localStorage.setItem(k,texto);
            if(localStorage.getItem(k)!==texto)throw Error('Falha ao validar o backup local.');
        }
        function pfRevalidarJanelaSync(remote){
            const guard=window.PFAuditProtection;
            if(!guard?.janelaBloqueada?.())return;
            const base=pfLerBaseFinanceiraConfirmada();
            const local=coletarPacoteNuvem();
            if(!base||!pfMesmaVersao(base.version,remote.updated_at)||
               !pfDadosFinanceirosIguais(local,base.financeiro)||!pfDadosFinanceirosIguais(local,remote.payload))
                throw Error('Janela desatualizada. Recarregue para conferir a cópia local.');
            guard.revalidarJanela(base.user_id,local.transacoes,remote);
        }
