from pathlib import Path
import re

PERSONAL_VERSION='V4.11.18'


def corrigir_sincronizacao(html, distribuicao=False):
    storage='pfdLocal' if distribuicao else 'localStorage'
    helper=Path(__file__).with_name('sincronizacao_automatica.js').read_text(encoding='utf-8')
    helper+='\n'+Path(__file__).with_name('recuperacao_celular.js').read_text(encoding='utf-8')
    helper=helper.replace('localStorage',storage)
    marker='        async function pfSincronizarConta(){'
    if html.count(marker)!=1:
        raise ValueError('Não foi possível localizar a sincronização compartilhada.')
    html=html.replace(marker,helper+marker,1)
    start=html.index('                if(remote?.payload&&!pfMesmaVersao(remote.updated_at,known))')
    end=html.index('                const headers=',start)
    merge="""                pfValidarLeituraSync(remote,session.user.id);
                const original=coletarPacoteNuvem(),token=localStorage.getItem('pf_alteracao_token')||'';
                let payload=original;
                if(remote?.payload&&!pfMesmaVersao(remote.updated_at,known)){
                    const base=pfLerBaseFinanceiraConfirmada();
                    if(!base||base.user_id!==session.user.id||pfInstanteNuvem(remote.updated_at)<=pfInstanteNuvem(known))
                        throw Error('Conflito de sincronização: falta uma base comum válida. Os dados locais foram preservados.');
                    payload=pfConciliarLancamentos(base.financeiro,original,remote.payload,m=>window.prompt(m));
                    pfBackupConciliacao(session.user.id,original,remote);
                }
"""
    html=html[:start]+merge.replace('localStorage',storage)+html[end:]
    anchor="                localStorage.setItem(CHAVE_ULTIMA_SINCRONIZACAO,rows[0].updated_at);"
    verify="""                if(pfIdContaSync()!==session.user.id||known!==(localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO)||'')||
                   token!==(localStorage.getItem('pf_alteracao_token')||'')||pfComparacaoRecebimento(original)!==pfComparacaoRecebimento(coletarPacoteNuvem()))
                    throw Error('Há alterações pendentes. Sincronize novamente.');
                if(payload!==original){
                    if(!pfDadosFinanceirosIguais(payload,rows[0].payload))throw Error('Resposta divergente da nuvem.');
                    aplicarPacoteNuvem(payload);
                    if(!pfDadosFinanceirosIguais(payload,coletarPacoteNuvem()))throw Error('Confira a cópia local antes de continuar.');
                }
"""
    if html.count(anchor.replace('localStorage',storage))!=1:raise ValueError('Confirmação de envio não localizada.')
    html=html.replace(anchor.replace('localStorage',storage),(verify+anchor).replace('localStorage',storage),1)
    old="if(pfTemAlteracoesLocais()){await salvarPacoteNuvem();return 'enviado';}"
    new="if(pfTemAlteracoesLocais()){if(await pfConfirmarCopiasIguais(remote))return 'enviado';await salvarPacoteNuvem();return 'enviado';}"
    if html.count(old)!=1:
        raise ValueError('A regra de envio mudou; revise a reconciliação antes de publicar.')
    html=html.replace(old,new,1)
    # O relógio não aplica diretamente uma leitura potencialmente antiga.
    periodic=html.index('        // Atualização automática periódica:')
    a=html.index('                const session = await obterSessaoNuvem();',periodic)
    b=html.index('            } catch(e)',a)
    html=html[:a]+"""                if(pfEdicaoPagamento()||document.hidden||document.body.classList.contains('auth-pendente'))return;
                const session=await obterSessaoNuvem();
                if(!session||pfEdicaoPagamento()||pfEnviosPendentes)return;
                const conta=pfIdContaSync(),inicio=pfVersaoLeitura();
                const remoto=await carregarPacoteNuvem();
                if(!remoto?.payload||!conta||conta!==pfIdContaSync()||pfEdicaoPagamento()||inicio!==pfVersaoLeitura())return;
                const known=localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO)||'';
                if(remoto.updated_at&&!pfMesmaVersao(remoto.updated_at,known)&&!pfEnviosPendentes)
                    await pfVerificarNuvemAoRetornar();
""".replace('localStorage',storage)+html[b:]
    apply='        function aplicarPacoteNuvem(payload) {'
    if html.count(apply)!=1:raise ValueError('Aplicação da nuvem não localizada.')
    html=html.replace(apply,apply+"\n            if(window.PFQuickDate?.editing?.())throw Error('Conclua a edição da data antes de receber dados.');",1)
    # Na interface móvel, conexão da sessão não comprova sincronização dos dados.
    old="el('cloud').classList.toggle('online',sessionConnected);el('cloud').textContent=/sincronizando/i.test(raw)?'↻ Sincronizando':sessionConnected?'● Conectada':'○ Desconectada';"
    new="const synced=sessionConnected&&raw==='Online';el('cloud').classList.toggle('online',synced);el('cloud').textContent=/sincronizando/i.test(raw)?'↻ Sincronizando':/falha|erro|pendente|expirada/i.test(raw)?'● Sincronização pendente':synced?'● Sincronizada':'○ Sem confirmação';"
    html=html.replace(old,new)
    html=html.replace("if (badge) badge.textContent = 'Online';", "if (badge && /^(Local|Conectar)$/.test(badge.textContent.trim())) atualizarStatusNuvem('Conta conectada; aguardando sincronização.');")
    html=html.replace("indicator('Online');return fresh;", "return fresh;")
    # As alterações automáticas de status não devem impedir o recebimento do PC.
    anchor='        function pfTemAlteracoesLocais(){'
    html=html.replace(anchor,anchor+'\n            const confirmed=pfLerBaseFinanceiraConfirmada();if(confirmed)return !pfDadosFinanceirosIguais(coletarPacoteNuvem(),confirmed.financeiro);',1)
    html=html.replace('            const operation=async()=>{', "            const operation=async()=>{\n                if(pfRecebendoDadosNuvem)throw Error('Recebimento da nuvem em andamento. Aguarde a conclusão.');",1)
    html=html.replace("localStorage.setItem('pf_alteracao_confirmada',token);".replace('localStorage',storage),"localStorage.setItem('pf_alteracao_confirmada',token);pfSalvarBaseFinanceiraConfirmada(payload,session.user.id,rows[0].updated_at);".replace('localStorage',storage),1)
    html=html.replace(marker,marker+"\n            if(pfRecebendoDadosNuvem)throw Error('Recebimento da nuvem em andamento. Aguarde a conclusão.');",1)
    # Impedir que uma resposta atrasada atravesse a troca de conta.
    inicio=html.index(marker)
    pos=html.index('            await pfFilaEnvio;',inicio)
    html=html[:pos]+"""            if(pfEdicaoPagamento())throw Error('Conclua a edição ou a prévia antes de sincronizar.');
            const versaoLeitura=pfVersaoLeitura();
            const contaLeitura=pfIdContaSync();
            if(!contaLeitura)throw Error('Entre novamente na conta.');
"""+html[pos:]
    envio="headers.Prefer='return=representation';"
    pos=html.index(envio,html.index('        async function salvarPacoteNuvem()'))+len(envio)
    html=html[:pos]+"""
                if(pfIdContaSync()!==session.user.id)throw Error('A conta mudou antes do envio.');
                if(known!==(localStorage.getItem(CHAVE_ULTIMA_SINCRONIZACAO)||'')||
                   token!==(localStorage.getItem('pf_alteracao_token')||'')||
                   pfComparacaoRecebimento(original)!==pfComparacaoRecebimento(coletarPacoteNuvem()))
                    throw Error('Há alterações pendentes. Sincronize novamente.');
""".replace('localStorage',storage)+html[pos:]
    anchor="            if(!remote?.payload){await salvarPacoteNuvem();return 'enviado';}"
    if html.count(anchor)!=1:raise ValueError('Leitura da conta não localizada.')
    html=html.replace(anchor,"""            pfChecarLeitura(versaoLeitura);
            pfValidarLeituraSync(remote,contaLeitura);
"""+anchor+"""
            pfRevalidarJanelaSync(remote);
            const referencia=pfLerBaseFinanceiraConfirmada();
            if(referencia&&pfInstanteNuvem(remote.updated_at)<pfInstanteNuvem(referencia.version))
                throw Error('Conflito a resolver. A leitura da nuvem está desatualizada.');
""",1)
    # Uma confirmação perdida não exige repetir o envio do mesmo pacote.
    ponto='            if(pfTemAlteracoesLocais()){if(await pfConfirmarCopiasIguais(remote))'
    if html.count(ponto)!=1:raise ValueError('Conciliação automática não localizada.')
    html=html.replace(ponto,"""            if(pfTemAlteracoesLocais()&&pfConfirmarRetomadaSync(remote,contaLeitura))return 'enviado';
""".replace('localStorage',storage)+ponto,1)
    anchor="            atualizarStatusNuvem('Banco da sua conta carregado neste dispositivo.',true);return 'carregado';"
    html=html.replace(anchor,"            pfSalvarBaseFinanceiraConfirmada(remote.payload,pfIdContaSync(),remote.updated_at);\n"+anchor,1)
    # O envio agendado passa pela mesma reconciliação da sincronização manual.
    html=html.replace('if (session) await salvarPacoteNuvem();','if (session) await pfSincronizarConta();',1)
    button='<button type="button" onclick="receberDadosNuvemComBackup()" class="w-full border border-blue-700 text-blue-800 rounded-lg py-2.5 text-sm font-semibold">Receber dados do PC/nuvem (com backup)</button>'
    anchor='                    <button onclick="testarConexaoNuvem()"'
    if html.count(anchor)!=1:raise ValueError('Não foi possível incluir o recebimento seguro no painel de nuvem.')
    html=html.replace(anchor,'                    '+button+'\n'+anchor,1)
    html=html.replace('neste PC','neste dispositivo').replace('este PC','este dispositivo')
    # Acesso à conta/tabela não comprova transferência: não deixe o teste pintar Online.
    a=html.index('        async function testarConexaoNuvem() {')
    b=html.index('        function fecharConfiguracaoNuvem()',a)
    html=html[:a]+'        async function testarConexaoNuvem() { return await pfTestarConexaoNuvem(); }\n\n'+html[b:]
    if not distribuicao:
        old="try { await supabaseCliente.auth.signOut({ scope: 'local' }); } catch (_) {}"
        if html.count(old)!=1:raise ValueError('A rotina de login mudou; revise a preservação da sessão.')
        html=html.replace(old,'// Preserva a sessão anterior até a nova autenticação ser validada.',1)
        html=html.replace('// Limpa uma sessão antiga somente deste dispositivo antes de autenticar.','// Uma tentativa recusada não deve encerrar a sessão anterior.',1)
        a=html.index('        async function entrarNuvem()');b=html.index('        async function criarContaNuvem()',a)
        region=html[a:b].replace('const detalhe = resumirErroSupabase(e);','const detalhe = pfDetalheFalhaLoginNuvem(e);')
        html=html[:a]+region+html[b:]
        html=re.sub(r"const CURRENT_VERSION='V[0-9.]+';", "const CURRENT_VERSION='"+PERSONAL_VERSION+"';",html)
    html=html.replace("badge.textContent=ok?'Online':","badge.textContent=navigator.onLine===false?'Aguardando conexão':/conflito/i.test(texto)?'Conflito a resolver':ok?'Online':",1)
    html=html.replace("el('cloud').textContent=/sincronizando/i.test(raw)?","el('cloud').textContent=/aguardando conexão|conflito/i.test(raw)?raw:/sincronizando/i.test(raw)?",1)
    return html
