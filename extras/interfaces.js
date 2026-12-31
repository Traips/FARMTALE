/* FarmTale — textos simples nas interfaces novas (A, B, C, D), pedido em 26/12.
   Cada janela técnica ganha um resumo em palavras simples; o conteúdo completo de sempre fica em "Ver detalhes".
   Não muda regra nem conta: chama as mesmas funções do jogo. Na interface Atual nada passa por aqui.
   Embutido no jogo por interfaces_embed.py, logo depois de interfaces-jogo.js. */
(function () {
  'use strict';
  const { jan, op, pap, ic, im, mil, num, pc, bar, uni, data, vis, ganha, culturas, pendencias, FUNC, precoGo, nomePraga, diasPraga } = IFC.x, novo = IFC.x.novo, modo = IFC.x.modo;
  const ORI = {}; let DET = '';
  const css = document.createElement('style');
  css.textContent = `.zi2{display:grid;grid-template-columns:32px 1fr auto;gap:10px;align-items:center;padding:8px 10px;margin:4px 0;min-height:46px}.zi2 small,.zd small{display:block;font-weight:normal;opacity:.85}.zi2>b{text-align:right}
.zpe{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin-top:10px}.ifr .zpe button{min-height:42px;padding:0 8px;text-decoration:underline}
.ifr .zal{border-radius:8px;padding:9px 10px;margin:8px 0;background:#ffd9d2;color:#8f1a0b;font-weight:bold}.ifr .zok{border-radius:8px;padding:9px 10px;margin:8px 0;background:#dff2c8;color:#23480c;font-weight:bold}
.ifr .zcp{width:100%;min-height:46px;padding:6px 10px;margin:4px 0 8px;font:inherit;font-weight:normal;border-radius:8px;border:2px solid #8888;background:#fff;color:#222;box-sizing:border-box}
.ifr label.zck{display:flex;gap:10px;align-items:center;min-height:44px;margin:4px 0}.ifr label.zck input{width:22px;height:22px;flex:none;margin:0}
.zd{border-bottom:1px solid #8886}.zd summary{display:grid;grid-template-columns:32px 1fr auto;gap:10px;align-items:center;min-height:52px;padding:6px 4px;cursor:pointer;list-style:none}.zd summary::-webkit-details-marker{display:none}.zd[open] summary>b:last-child{opacity:.8}.zd>div{padding:0 4px 12px;font-weight:normal;line-height:1.45}.zd>div p{margin:6px 0}
.zh{font-size:16px;margin:16px 0 4px;font-weight:bold}.ifr ol,.ifr ul{margin:6px 0;padding-left:22px}.ifr li{margin:5px 0}.zft{display:block;width:min(100%,280px);margin:8px auto;border-radius:8px;border:1px solid #0006}
.zgo{color:#2c7a12}.zno{color:#b32412}.B .zgo,.D .zgo{color:#d9ff9a}.B .zno,.D .zno{color:#ffb3a6}
.zslot{padding:8px 2px;border-bottom:1px solid #8886}.ifr .zb3{display:flex;gap:6px;flex-wrap:wrap}.ifr .zb3 .zop{display:block;text-align:center;flex:1 1 30%;margin:4px 0!important}
.zcurto .at-n,.zcurto .at-t,.zcurto .at-rol,.zcurto .zes{display:none}`;
  document.head.appendChild(css);

  /* ---------- palavras simples (avisos rápidos, confirmações e janelas sem resumo próprio) ---------- */
  const TROCA = [
    [/A cultura foi plantada fora da janela ZARC; não há cobertura/g, 'Foi plantada fora de época: não dá para fazer seguro'], [/Fora da janela ZARC\.?/g, 'Não é época de plantar esta cultura.'], [/Esta gleba já possui apólice ativa/g, 'Esta gleba já tem seguro'], [/Esta safra perene já teve seguro contratado/g, 'Esta safra já teve seguro'], [/Perenes: contratação somente até 30 dias após o plantio ou a colheita/g, 'O seguro só pode ser feito até 30 dias depois de plantar ou colher'],     [/Contratação anual bloqueada após 10 dias do plantio/g, 'O seguro só pode ser feito até 10 dias depois de plantar'],
    [/\[[a-zçãáéíóúâêô_ -]+\]\s*/gi, ''], [/Regularize ou renegocie a dívida em atraso antes de contratar outro crédito/g, 'Pague a dívida atrasada antes de pegar outro empréstimo'],
    [/Há contrato\(s\) em atraso\. Novas contratações ficam bloqueadas até regularização ou renegociação/g, 'Há parcela atrasada. Pague antes de pegar outro empréstimo'],
    [/Amortização antecipada|Antecipação registrada/g, 'Pagamento adiantado'], [/principal abatido/g, 'dívida reduzida em'], [/Abatimento efetivo do principal/g, 'A dívida diminui'], [/Desconto de 50% dos juros proporcionais/g, 'Desconto nos juros'], [/Juros proporcionais na parte antecipada/g, 'Juros até hoje'],
    [/Prêmio do seguro( \(contratação via custeio\))?/g, 'Custo do seguro'], [/[Pp]rêmio pago/g, 'pago'], [/Implantação via custeio — /g, 'Plantio com empréstimo: '], [/Plantio via Crédito de Custeio/g, 'Plantio com empréstimo'],
    [/Custeio recebido/g, 'Empréstimo recebido'], [/Custeio contratado/g, 'Empréstimo feito'], [/Crédito contratado/g, 'Empréstimo feito'], [/Custeio da safra prorrogado/g, 'Empréstimo do plantio adiado'], [/, sem perda de escore/g, ''],
    [/[Ff]ora da janela ZARC/g, 'fora da época'], [/[Dd]entro da janela ZARC/g, 'na época certa'], [/[Jj]anela ZARC/g, 'época de plantio'], [/ \(ZARC\)/g, ''], [/Fora da época de plantio para esta cultura/g, 'Não é época de plantar esta cultura'],
    [/Despesa registrada como conta a pagar/g, 'Faltou dinheiro: a conta ficou para pagar depois'], [/Caixa insuficiente/g, 'Falta dinheiro'], [/ \(CET [^)]*\)/g, ''], [/% a\.a\./g, '% ao ano'], [/% a\.m\./g, '% ao mês'],
    [/Saldo devedor( total| atual)?/g, 'Falta pagar'], [/Novo saldo devedor/g, 'Vai faltar pagar'], [/Contrato a termo/g, 'Preço combinado'], [/contratos a termo/g, 'preço combinado'], [/contrato a termo/g, 'preço combinado'], [/Associe-se à cooperativa para firmar/g, 'Entre na cooperativa para ter'],
    [/Preço fixo de hoje, sem prêmio da cooperativa\. Entrega automática no vencimento com o estoque convencional; multa de 15% sobre o que faltar\./g, 'Você garante o preço de hoje. A entrega sai do seu estoque no dia combinado. Se faltar produto, paga multa de 15% do que faltou.'], [/capacidade de entrega ~/g, 'dá para entregar cerca de '],
    [/Capina manual/g, 'Capina'], [/[Ee]stresse hídrico/g, 'falta de água'], [/[Ll]ençol freático/g, 'água embaixo da terra'], [/Lençol crítico/g, 'Pouca água embaixo da terra'], [/Contas a pagar em aberto/g, 'Contas atrasadas'], [/Periodicidade das parcelas/g, 'Pagar de quanto em quanto tempo?'],
[/, silo e quebra técnica/g, ''], [/Implantação/g, 'Plantio'], [/Defensivo: /g, 'Veneno: '], [/Biológico: /g, 'Natural: '], [/ · Gleba \d+[·.]\d+/g, '']
  ];
  const fala = s => { s = String(s); for (const [a, b] of TROCA) s = s.replace(a, b); return s; };
  window.FALA = s => novo() ? fala(s) : s;
  const _toast = toast;
  window.toast = toast = function (s) { if (!novo()) return _toast.apply(this, arguments); s = fala(s); _toast(s); clearTimeout(tt); tt = setTimeout(() => { $('toast').style.opacity = 0; }, Math.max(2400, Math.min(6000, s.length * 60))); };
  const _gconf = gconf;
  window.gconf = gconf = function (m, a, b) { return _gconf.call(this, novo() ? fala(m) : m, a, b); };
  /* o Mercado (abas, gráfico, venda e notícias) fica com o texto de sempre */
  const noMercado = () => !!document.querySelector('#win .mk-abas,#win #qr');
  const troca = raiz => { if (noMercado()) return; const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const v = fala(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } };

  /* ---------- resumo x detalhes ---------- */
  const $w = q => document.querySelector('#win ' + q);
  const pe = (nome, args, mais = '', rot = 'Ver detalhes') => `<div class="zpe">${mais}<button type="button" onclick="${`TXT.det('${nome}',${JSON.stringify(args || [])})`.replace(/"/g, '&quot;')}">${rot}</button></div>`;
  const lk = (t, f) => `<button type="button" onclick="${f}">${t}</button>`;
  /* troca a janela do jogo pelo resumo; o resumo devolve false quando prefere a janela de sempre */
  function resumo(nome, f, tri) {
    const o = window[nome]; if (typeof o !== 'function') return; ORI[nome] = o;
    const w = function () {
      if (!novo() || (nome === 'newsWin' && wo && noMercado())) return o.apply(this, arguments);
      if (DET === nome) { const r = o.apply(this, arguments); volta(nome, [...arguments]); return r; }
      DET = ''; if (tri) IFC.x.tri(tri); if (f.apply(this, arguments) !== false) return;
      const r = o.apply(this, arguments); const b = $w('.wb'); if (wo && b && !$w('.ifr') && !b.querySelector('svg')) troca(b); return r;
    };
    window[nome] = w; return w;
  }
  function volta(nome, args) {
    const b = $w('.wb'); if (!b || b.querySelector('.zvo') || $w('.ifr')) return;
    const p = document.createElement('p'); p.className = 'zvo'; p.innerHTML = '<button type="button">‹ Ver resumo</button>';
    p.firstChild.onclick = () => { cw(); window[nome].apply(null, args); }; b.insertBefore(p, b.firstChild);
  }
  const _cw = cw; window.cw = cw = function () { DET = ''; return _cw.apply(this, arguments); };
  const li = (k, t, d = '', b = '', cl = '') => `<div class="zi2">${k ? ic(k) : '<span></span>'}<span>${t}${d ? `<small>${d}</small>` : ''}</span><b class="${cl}">${b}</b></div>`;
  const abre = (k, t, d, b, corpo, cl = '') => `<details class="zd"><summary>${typeof k === 'number' ? im(k) : ic(k)}<span>${t}${d ? `<small>${d}</small>` : ''}</span><b class="${cl}">${b}</b></summary><div>${corpo}</div></details>`;
  const verde = (t, f, no) => `<button type="button" class="zverde" style="width:100%;margin-top:8px" ${no ? 'disabled' : ''} onclick="${f}">${t}</button>`;
  const h = t => `<div class="zh">${t}</div>`, aviso = t => `<div class="zal">${t}</div>`, bom = t => `<div class="zok">${t}</div>`;
  const pct = v => (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%', gleba = i => 'gleba ' + ((i % N) + 1) + '·' + ((i / N | 0) + 1);

  /* ---------- banco ---------- */
  const LINHA = { pronampCusteio: ['plantio', 'Para plantar', 'Paga tudo de uma vez, 60 dias depois da colheita'], pecuariaStart: ['pecuaria', 'Para criar animais', 'Paga até 80% do curral, da granja ou do tanque'], pronampModerfrota: ['maquinas', 'Para máquinas e obras', 'Trator, silo, poço e outros'], pronampProirriga: ['regar', 'Para irrigação', 'Gotejamento, aspersor e pivô'], moderfrota: ['construir', 'Investimento maior', 'Para fazendas que já vendem bem'] };
  const nomeL = l => l.legacyName ? 'Dívida renegociada' : LINHA[l.line] ? 'Empréstimo ' + LINHA[l.line][1].replace(/^P/, 'p').replace(/^I/, 'i') : creditLineName(l);
  const vivos = () => S.loans.filter(l => ['active', 'grace', 'default'].includes(l.status) && l.balance > .005);
  function banco(tab = 'overview', linha = null) {
    if (!S) return false; normalizeCreditState(); normalizeInsuranceState(); creditScoreNormalize();
    const A = vivos(), atras = A.filter(l => l.status === 'default');
    if (tab === 'overview') {
      const px = A.filter(l => l.nextDueDate != null).sort((a, b) => a.nextDueDate - b.nextDueDate)[0], cp = (S.payables || []).filter(p => p && p.status === 'open'), cs = Math.round(S.cs), res = invFundTotal();
      jan('Banco', pap((atras.length ? aviso('Você tem parcela atrasada. Pague para poder pegar outro empréstimo.') : '') + li('dinheiro', 'Dinheiro na mão', '', fmt(S.m)) + li('banco', 'Você deve', A.length ? A.length + (A.length > 1 ? ' empréstimos' : ' empréstimo') : 'Nenhum empréstimo', fmt(S.loan))
        + (px ? li('calendario', 'Próxima parcela', data(px.nextDueDate), fmt(creditInstallmentDisplay(px))) : '') + (cp.length ? li('recibo', 'Contas atrasadas', cp.length + (cp.length > 1 ? ' contas' : ' conta') + '. São pagas quando entrar dinheiro', fmt(cp.reduce((a, p) => a + (Number(p.amount) || 0), 0)), 'zno') : '')
        + (res > 0 ? li('cedulas', 'Reservado pelo banco', 'Usado sozinho quando você comprar máquina ou obra', fmt(res)) : '') + li('estrela', 'Confiança do banco', cs >= 70 ? 'Boa: juros menores' : cs >= 45 ? 'Média: pague em dia para subir' : 'Baixa: juros maiores', cs + ' de 100')
        + op('cedulas', 'Pegar empréstimo', '', "bk('new')", '›') + (A.length ? op('contrato', 'Pagar ou ver empréstimos', '', "bk('contracts')", '›') : '') + op('escudo', 'Seguro da lavoura', 'Recebe se o clima estragar', "bk('insurance')", '›') + op('livro_caixa', 'Entradas e saídas', '', "bk('statement')", '›') + pe('bk', ['overview'])));
    } else if (tab === 'new' || (tab === 'contract' && !linha)) {
      const av = getAvailableLines().map(l => l.id), blk = creditBlockReason();
      jan('Pegar empréstimo', pap(atras.length ? aviso('Pague a parcela atrasada antes de pegar outro empréstimo.') + op('contrato', 'Ver o que está atrasado', '', "bk('contracts')", '›') : (blk ? aviso('O banco parou de emprestar até ' + data(S.creditBlockUntil) + ', por causa de parcelas atrasadas.') : '') + '<p>Para que você precisa do dinheiro?</p>'
        + CREDIT_LINES.map(l => { const L = LINHA[l.id] || ['banco', l.name, ''], ok = av.includes(l.id), lim = ok ? creditLimit(l.id) : 0, pq = ok && lim >= 1000 ? L[2] : l.minRevenue && rollingAnnualSales() < l.minRevenue ? 'Libera quando você vender ' + mil(l.minRevenue) + ' em um ano' : (S.farmLevel || 0) < (l.minFarmLevel || 0) ? 'Libera no nível ' + (l.minFarmLevel + 1) : 'Não disponível agora'; return `<div style="${ok && lim >= 1000 ? '' : 'opacity:.6'}">` + op(L[0], L[1], pq + (ok && lim >= 1000 ? `<br>Até ${mil(lim)} · juros de ${pct(creditContractRate(l.id))} ao ano` : ''), `bk('contract','${l.id}')`, '›') + '</div>'; }).join('') + pe('bk', ['new'], lk('Voltar', 'bk()'))));
    } else if (tab === 'contract') {
      const l = CREDIT_LINES.find(x => x.id === linha), L = LINHA[linha]; if (!l || !L) return false; if (atras.length || !getAvailableLines().some(x => x.id === linha)) { if (atras.length) return banco('new'); return false; }
      const base = li('dinheiro', 'O banco empresta até', '', mil(creditLimit(linha))) + li('grafico', 'Juros', '', pct(creditContractRate(linha)) + ' ao ano');
      if (linha === 'pronampCusteio') {
        const C = CR.map((c, k) => k).filter(k => k < NC && CROP_UNLOCK_LEVEL[k] <= S.farmLevel + 1 && isPlantingAllowed(k)); if (C.length && !C.includes(custeioCropSelection)) custeioCropSelection = C[0];
        jan('Empréstimo para plantar', pap(base + li('calendario', 'Quando paga', 'De uma vez, 60 dias depois da colheita') + (C.length ? `<label for="custeioCropSelect"><b>O que vai plantar?</b></label><select class="zcp" id="custeioCropSelect" onchange="custeioCropSelection=Number(this.value)">${C.map(k => `<option value="${k}" ${k === custeioCropSelection ? 'selected' : ''}>${CR[k][1]}</option>`).join('')}</select><label class="zck"><input type="checkbox" id="custeioComSeguro" ${custeioWithInsurance ? 'checked' : ''} onchange="custeioWithInsurance=this.checked"><span>Fazer seguro junto<small style="display:block;font-weight:normal">O seguro sai do seu dinheiro agora</small></span></label>` + verde('Escolher a gleba', 'startCusteioPlotSelection()') : aviso('Nenhuma cultura está na época de plantio este mês.')) + pe('bk', ['contract', linha], lk('Voltar', "bk('new')"))));
      } else jan(l.id === 'moderfrota' ? 'Investimento maior' : 'Empréstimo ' + L[1].toLowerCase(), pap(base + li('calendario', 'Prazo', 'Pode começar a pagar a dívida só depois de ' + l.graceMonths + ' meses', Math.round(l.termMonths / 12) + ' anos')
        + (/oderfrota/.test(linha) ? op('maquinas', 'Escolher uma máquina', '', `openModerfrotaMachineMenu('${linha}')`, '›') : '') + op(linha === 'pecuariaStart' ? 'pecuaria' : linha === 'pronampProirriga' ? 'regar' : 'construir', linha === 'pecuariaStart' ? 'Escolher a criação' : linha === 'pronampProirriga' ? 'Escolher a irrigação' : 'Escolher uma obra', '', `openModerfrotaConstructionMenu('${linha}')`, '›') + pe('bk', ['contract', linha], lk('Voltar', "bk('new')"))));
    } else if (tab === 'contracts') {
      jan('Seus empréstimos', pap((A.length ? A.map(l => {
        const p = l.pendingInstallment, v = p ? Number(p.amount) : creditInstallmentDisplay(l), cul = Number.isFinite(Number(l.custeioCropType)) && l.line === 'pronampCusteio' && CR[l.custeioCropType] ? ' (' + CR[l.custeioCropType][1].toLowerCase() + ')' : '', nadata = l.nextDueDate == null;
        return h(nomeL(l) + cul) + (p ? aviso('Parcela atrasada desde ' + data(p.dueDate) + '. Os juros aumentam todo mês.') : '') + li('banco', 'Falta pagar', '', fmt(l.balance)) + li('calendario', p ? 'Parcela atrasada' : 'Próxima parcela', p ? '' : nadata ? 'Vence 60 dias depois da colheita' : data(l.nextDueDate) + (l.status === 'grace' ? '. Por enquanto só juros' : ''), fmt(v))
          + `<div class="zb3"><button type="button" class="zop" ${S.m < v ? 'disabled' : ''} onclick="payInstallment(${l.id})">Pagar parcela</button>${l.harvestLinked || p ? '' : `<button type="button" class="zop" onclick="openEarlyRepayment(${l.id})">Adiantar</button>`}${canRenegotiateLoan(l) ? `<button type="button" class="zop" onclick="gconf('Renegociar esta dívida?\\nVocê ganha 5 anos para pagar, mas os juros sobem 1% ao ano. Só pode uma vez.',()=>renegotiateLoan(${l.id}),'Renegociar')">Renegociar</button>` : ''}</div>`;
      }).join('') : '<p>Você não deve nada ao banco.</p>') + (A.length ? '<p class="zmut">Tendo dinheiro na mão, a parcela é paga sozinha no dia.</p>' : '') + pe('bk', ['contracts'], lk('Voltar', 'bk()'))));
    } else if (tab === 'insurance') {
      const i = insuranceSelectedPlot, q = i != null ? getInsuranceQuote(Number(i), null, insuranceCoverageSelection) : null, O = insuranceCropOptions(), sel = getInsuranceCropSelection(), AT = (S.insurances || []).filter(p => insurancePolicyIsActive(p)); let c = '';
      if (q && q.eligible) { const pl = q.needsPlanting ? creditRound(CR[q.cropType][2] * (.7 + .3 * seedF(q.cropType)) * (T[q.plotIndex].og ? 1.2 : 1)) : 0, tt2 = q.premium + pl; c = h(CR[q.cropType][1] + ' na ' + gleba(q.plotIndex)) + li('recibo', 'Você paga agora', q.needsPlanting ? `Seguro ${mil(q.premium)} e plantio ${mil(pl)}` : 'Uma vez só', fmt(tt2)) + li('escudo', 'Se perder tudo, recebe até', 'Já com o desconto do seguro', mil(q.lmi * (1 - q.deductibleMin))) + '<p class="zmut">Começa a valer 10 dias depois.</p>' + verde(q.needsPlanting ? 'Fazer seguro e plantar' : 'Fazer seguro', `contractInsurance(${q.plotIndex})`, S.m < tt2) + (S.m < tt2 ? aviso('Falta dinheiro para pagar.') : ''); }
      else if (q) c = aviso(fala(q.reason));
      jan('Seguro da lavoura', pap(`<p>Se geada, calor, seca, vento ou enchente estragar a lavoura, você recebe dinheiro. Praga e mato não entram.</p><label for="insuranceCropSelect"><b>Cultura</b></label><select class="zcp" id="insuranceCropSelect" onchange="setInsuranceCrop(this.value)">${O.map(o => `<option value="${o.k}" ${o.k === sel ? 'selected' : ''}>${o.crop[1]}</option>`).join('')}</select><b>Quanto da colheita proteger?</b><div class="zx" style="gap:5px;margin:4px 0 8px">${INSURANCE_COVERAGE_LEVELS.map(v => `<button type="button" class="zop zg ${v === insuranceCoverageSelection ? 'sl' : ''}" style="display:block;text-align:center" onclick="setInsuranceCoverage(${v})">${Math.round(v * 100)}%</button>`).join('')}</div>` + op('local', i == null ? 'Escolher a gleba no mapa' : 'Trocar de gleba', '', 'startInsurancePlotSelection()', '›') + c
        + (AT.length ? h('Já protegidas') + AT.map(p => li('escudo', CR[p.cropType] ? CR[p.cropType][1] : 'Lavoura', 'Na ' + gleba(p.plotIndex) + ', até ' + data(p.endDate), mil(p.lmi ?? p.insuredValue))).join('') : '') + pe('bk', ['insurance'], lk('Voltar', 'bk()'))));
    } else if (tab === 'statement') {
      const X = S.tx || [], M30 = X.filter(e => S.d - e.d < 30), so = d => M30.filter(e => e.dir === d).reduce((a, e) => a + e.amount, 0), en = so('in'), sa = so('out');
      jan('Entradas e saídas', pap('<p>Nos últimos 30 dias:</p>' + li('dinheiro', 'Entrou', '', fmt(en), 'zgo') + li('despesa', 'Saiu', '', fmt(sa), 'zno') + li('calculadora', en >= sa ? 'Sobrou' : 'Faltou', '', fmt(Math.abs(en - sa)), en >= sa ? 'zgo' : 'zno') + h('O que aconteceu') + (X.slice(0, 25).map(e => `<div class="zi2" style="grid-template-columns:1fr auto"><span>${introEsc(fala(e.desc))}<small>${data(e.d)}</small></span><b class="${e.dir === 'in' ? 'zgo' : 'zno'}">${e.dir === 'in' ? '+' : '−'} ${fmt(e.amount)}</b></div>`).join('') || '<p>Nada ainda.</p>') + pe('bk', ['statement'], lk('Voltar', 'bk()'))));
    } else return false;
  }
  resumo('bk', banco, 'banco');
  const prazo = (l, tela) => `<b>Pagar de quanto em quanto tempo?</b><select class="zcp" id="moderfrotaPaymentFrequency" onchange="moderfrotaPaymentFrequency=this.value">${[['monthly', 'Todo mês'], ['quarterly', 'A cada 3 meses'], ['annual', 'Uma vez por ano']].map(([v, n]) => `<option value="${v}" ${moderfrotaPaymentFrequency === v ? 'selected' : ''}>${n}</option>`).join('')}</select><label class="zck"><input type="checkbox" id="moderfrotaUseGrace" ${moderfrotaUseGrace ? 'checked' : ''} onchange="moderfrotaUseGrace=this.checked"><span>Pagar só os juros nos primeiros ${l.graceMonths} meses</span></label>`;
  const entrada = (c, lim) => Math.max(0, creditRound(c - Math.min(c * .8, lim)));
  resumo('openModerfrotaMachineMenu', function (id = 'moderfrota') {
    LG = -1; if (!S) return; moderfrotaLineId = CREDIT_LINES.some(x => x.id === id) ? id : 'moderfrota'; const l = creditLine(moderfrotaLineId), lim = creditLimit(moderfrotaLineId), tem = getAvailableLines().some(x => x.id === moderfrotaLineId);
    jan('Financiar máquina', pap(prazo(l) + IM.map(m => { const e = entrada(m[3], lim), dono = S.o[m[0]], tr = m[0] === 'h' && (Number(S.farmLevel) || 0) < 2, no = !tem || dono || tr || S.m < e || lim <= 0; return `<div style="${no ? 'opacity:.55;pointer-events:none' : ''}">` + op(MAQ[m[0]][0], m[2], dono ? 'Você já tem' : tr ? 'Libera no nível 3' : 'Você paga ' + mil(e) + ' agora' + (S.m < e ? ' (falta dinheiro)' : ''), `financeModerfrotaMachine('${m[0]}','${moderfrotaLineId}')`, mil(m[3])) + '</div>'; }).join('') + pe('openModerfrotaMachineMenu', [moderfrotaLineId], lk('Voltar', `bk('contract','${moderfrotaLineId}')`))));
  }, 'banco');
  resumo('openModerfrotaConstructionMenu', function (id = moderfrotaLineId) {
    if (!S) return; moderfrotaLineId = CREDIT_LINES.some(x => x.id === id) ? id : 'moderfrota'; id = moderfrotaLineId; const l = creditLine(id), lim = creditLimit(id), ln = (k, n, c, a) => { const e = entrada(c, lim), no = e > S.m || lim <= 0; return `<div style="${no ? 'opacity:.55;pointer-events:none' : ''}">` + op(k, n, 'Você paga ' + mil(e) + ' agora' + (e > S.m ? ' (falta dinheiro)' : ''), `startModerfrotaConstruction(${a})`, mil(c)) + '</div>'; };
    jan('Financiar obra', pap(prazo(l) + '<p>Escolha e depois toque na gleba.</p>' + (id === 'pronampProirriga' ? '' : BL.map((b, i) => [b, i]).filter(([b]) => b[2] > 0 && b[3] !== 12 && (id !== 'pecuariaStart' || b[3] === 8)).map(([b, i]) => ln(icoObra(b), b[1], b[2], i)).join('')) + (id === 'pecuariaStart' ? '' : h('Irrigação') + '<p>Precisa de um poço. Comece pelo gotejamento e vá subindo.</p>' + [1, 2, 3, 4].map(n => ln('regar', IRN[n], IRC[n], -n)).join('')) + pe('openModerfrotaConstructionMenu', [id], lk('Voltar', `bk('contract','${id}')`))));
  }, 'banco');

  /* ---------- máquinas ---------- */
  const MAQ = { t: ['maquinas', 'Puxa todas as outras. Compre primeiro'], a: ['arar', 'Prepara a terra'], p: ['plantio', 'Planta'], v: ['pulverizador', 'Aplica adubo, veneno e natural'], c: ['colher', 'Colhe'], h: ['canhao', 'Rega 12 glebas de uma vez'] };
  resumo('imp', function () {
    const pr0 = a => a[3] * (1 - DIm[cl()] - (S.fm > S.d ? .25 : 0));
    jan('Máquinas', pap('<p>Sem máquina, você paga o serviço de fora. Com o trator e a máquina certa, o serviço custa menos de um terço.</p>' + h('Suas máquinas') + (IM.filter(a => S.o[a[0]]).map(a => op(MAQ[a[0]][0], a[2], 'Toque para vender', `TXT.vendeMaq('${a[0]}')`, mil(machineValue(a[0])))).join('') || '<p>Nenhuma ainda.</p>')
      + h('Comprar') + IM.filter(a => !S.o[a[0]]).map(a => { const tr = a[0] === 'h' && (Number(S.farmLevel) || 0) < 2, cus = pr0(a), no = tr || S.m < cus; return `<div style="${no ? 'opacity:.6' : ''}">` + op(MAQ[a[0]][0], a[2], tr ? 'Libera no nível 3' : MAQ[a[0]][1] + (S.m < cus ? '. Falta dinheiro' : ''), `TXT.compraMaq('${a[0]}')`, mil(cus)) + '</div>'; }).join('') + op('banco', 'Comprar com empréstimo', '', "bk('new')", '›') + h('Preço do serviço de fora, por gleba') + [['arar', 'Arar', 'plow'], ['plantio', 'Plantar', 'plant'], ['adubar', 'Adubar', 'fert'], ['pulverizador', 'Aplicar veneno', 'spray'], ['colher', 'Colher', 'harv']].map(([k, n, s]) => li(k, n, '', fmt(SV[s][0]))).join('') + pe('imp')));
  }, 'maquinas');

  /* ---------- construir ---------- */
  const ANI = { corte: 'boi', leite: 'leite', suino: 'suino', frango: 'frango', ovos: 'ovos', peixe: 'tilapia' }, liv = b => window.livApi && livApi.LIV[b[4]];
  function icoObra(b) { return b[3] === 8 ? ANI[(liv(b) || {}).id] || 'pecuaria' : { 3: 'silo', 4: 'celeiro', 10: 'poco', 12: 'regar', 11: 'laboratorio', 13: 'armazem', 14: 'estoque', 15: 'cafe', 16: 'polpa_morango', 17: 'vinho' }[b[3]] || 'construir'; }
  const DOBRA = { 3: 'Guarda 480 toneladas de grão', 4: 'Guarda colheita', 10: 'Tira água para irrigar. Pode dar seco', 12: 'Rega sozinha as glebas perto do poço', 11: 'Naturais contra praga 60% mais baratos', 13: 'Guarda 2.500 toneladas de verdura e fruta, que duram 3 vezes mais (morango: 62 dias)', 14: 'Verdura e fruta vendem 8% mais caro', 15: 'Transforma café em café torrado', 16: 'Faz polpa e suco de fruta', 17: 'Faz suco de uva e vinho' };
  resumo('bpick', function () {
    const L = BL.map((b, k) => [b, k]), un = { corte: 'bois', leite: 'vacas', suino: 'porcos', frango: 'frangos', ovos: 'galinhas', peixe: 'peixes' };
    const bloq = b => b[3] === 11 ? (cl() < 3 ? 'Precisa da cooperativa no nível 3' : T.some(u => u.s === 11) ? 'Você já tem uma' : '') : fala(typeof agroBuildBlock === 'function' && agroBuildBlock(b[3]) || '').replace(/^[^\wÀ-ú]+/, '');
    const ln = ([b, k]) => { const q = liv(b), no = bloq(b), pr1 = b[3] === 10 ? 'de 64 a 113 mil' : b[3] === 12 ? 'desde ' + mil(IRC[1]) : mil(b[2]); return `<div style="${no ? 'opacity:.6' : ''}">` + op(icoObra(b), b[1], no || (q ? 'Até ' + num(q.cap) + ' ' + (un[q.id] || 'animais') : DOBRA[b[3]] || ''), `TXT.obra(${k})`, `<span style="white-space:nowrap">${pr1}</span>`) + '</div>'; }, g = (t, f) => h(t) + L.filter(([b]) => f(b[3])).map(ln).join('');
    jan('Construir', pap('<p>Escolha e depois toque numa gleba vazia.</p>' + g('Guardar a colheita', s => s === 3 || s === 4 || s === 13) + g('Água', s => s === 10 || s === 12) + g('Criar animais', s => s === 8) + g('Ganhar mais na venda', s => [11, 14, 15, 16, 17].includes(s)) + pe('bpick')));
  });

  /* ---------- gleba: "Ver mais", poço e outras construções ---------- */
  resumo('info', function (i) {
    const t = T[i]; if (!t || t.s === 8 || t.z > 1 || t.initialBuilding || !t.o) return false;
    const x = i % N, y = i / N | 0, L = [], D = [], mv = MOVE_B.includes(Number(t.s)) ? op('local', 'Mudar de lugar', '', `startMoveBuilding(${i})`, mil(moveCost(t.s))) : '', foot = pe('info', [i]);
    if (t.s === 10) {
      const n = t.ir || 0, src = waterSourceAt(x, y, 6).kind === 'surface', lig = t.pumpOn !== false;
      const st = t.dry ? 'Este poço deu seco' : !n ? 'Ainda não rega. Instale o gotejamento' : !lig ? 'Desligada por você' : S.rain > 0 ? 'Parada porque está chovendo' : !src && S.aq <= .19 ? 'Parada: pouca água embaixo da terra' : src && S.sw < SURFACE_WATER_MIN ? 'Parada: rio ou lago muito baixo' : 'Regando sozinha';
      return jan('Poço', pap(li('regar', n ? IRN[n] : 'Sem irrigação', st) + (t.dry ? '' : li(src ? 'pipa' : 'poco', src ? 'Água do rio ou lago' : 'Água embaixo da terra', src ? '' : 'Abaixo de 20% o poço para', pc(src ? S.sw : S.aq) + '%') + (n ? op('tomada', lig ? 'Desligar' : 'Ligar', '', `togglePump(${i})`, '') : '')
        + (n < 4 ? op('regar', n ? 'Melhorar para ' + IRN[n + 1].toLowerCase() : 'Instalar gotejamento', n + 1 > irMax() ? ['', '', 'Precisa colher 3 culturas diferentes', 'Precisa da cooperativa no nível 3', 'Precisa de uma fazenda de R$ 20 milhões'][n + 1] : 'Depois toque neste poço', `TXT.obra(${BL.findIndex(b => b[3] === 12)})`, mil(IRC[n + 1])) : '')) + mv + foot)), undefined;
    }
    if (t.s > 2) {
      const n = structureName(t.s), A = AGRO_B[t.s]; let c = li(icoObra([0, 0, 0, t.s]), n, DOBRA[t.s] || '') + (A ? li('recibo', 'Custo por mês', '', fmt(A.fix)) : t.s === 11 ? li('recibo', 'Custo por mês', '', fmt(1500)) : '');
      if (t.s === 13) c += li('estoque', 'Ocupada', 'Verdura e fruta entram sozinhas', num(camaraUsedKg() / 1000) + ' de ' + num(camaraCapKg() / 1000) + ' t');
      if (t.s >= 15 && t.s <= 17) c += li('fabrica', 'Ainda cabe este mês', '', num(agroCapLeftKg(t.s)) + ' kg') + op('fabrica', 'Fabricar', '', `agroProcWin(${AGRO.findIndex(a => a.b === t.s)})`, '›') + op('mercado', 'Vender produtos', '', "mkt('g')", '›');
      return jan(n, pap(c + mv + foot)), undefined;
    }
    const irr = T.some((u, j) => u && u.s === 10 && !u.dry && u.ir > 0 && u.pumpOn !== false && cov(u, j, x, y)), seg = (S.insurances || []).find(p => Number(p.plotIndex) === i && insurancePolicyIsActive(p));
    let c = '', tit = 'Terra ' + (t.s === 1 ? 'arada' : 'livre');
    if (t.z === 1) { tit = 'Mata nativa'; c = li('arvore', 'Mata', 'Diminui as pragas em volta'); }
    else {
      if (t.s === 2) {
        const pf = PER.includes(t.k); tit = CR[t.k][1];
        if (t.dead) c += aviso('Lavoura perdida em ' + data(t.dd || S.d) + '. Causa: ' + fala(t.dc || 'não sei dizer')); else {
          const q = colheitaPrev(t, t.k); c += li('calendario', t.g >= 1 ? 'Pronta para colher' : 'Colhe em ' + data(eta(t)), 'Plantada em ' + data(t.pd ?? S.d), Math.round(Math.min(1, t.g) * 100) + '%') + li('cesta', 'Deve colher', 'Vale ' + mil(q * pr(t.k)) + ' hoje', num(q) + ' ' + uni(t.k)) + li('despesa', 'Já gastou aqui', '', fmt(cuGasto(t.cu) || t.invest || 0));
          if (t.st) D.push(`Passou sede por ${Math.round(t.st)} dias e perdeu ${Math.min(50, Math.round(t.st * 4))}% da colheita.`);
          if ((t.fr || 0) > 0) D.push(`Um dano na lavoura tirou ${pc(t.fr)}% da colheita.`); if ((t.tz || 0) > 0) D.push(`O tornado tirou ${pc(t.tz)}% da colheita.`);
          if (t.form > 0) D.push(`Ainda está crescendo: faltam uns ${t.form} dias para a primeira safra.`);
          if (t.rep > 0) D.push(`A mesma cultura foi plantada de novo aqui: colhe ${pc(monoLoss(t.k, t.rep))}% menos e tem mais praga. Troque no próximo plantio.`); if (pestLoss(t) >= .01) D.push(`A praga tirou ${pc(pestLoss(t))}% da colheita. Trate mais cedo.`);
          if (pf && dmul(t.k, (t.cyc || 0) + 1) < 1) D.push('As plantas estão velhas e produzem menos. Vale trocar de cultura.');
          if (nsm(t, i) > 0) D.push('Tem a mesma cultura do lado: a praga passa de uma para a outra.');
        }
      }
      c += li('agua', 'Água', irr ? 'Tem irrigação' : 'Só chuva ou rega', pc(t.w) + '%', t.w < SOIL_READILY_AVAILABLE_FRACTION ? 'zno' : '') + li('adubar', 'Adubo', t.n < .3 ? 'Solo fraco: adube' : t.n < .6 ? 'Solo médio' : 'Solo bom', pc(t.n) + '%', t.n < .3 ? 'zno' : '') + li('daninha', 'Mato', t.job > 0 ? 'Capina em andamento' : '', pc(t.wd) + '%', (t.wd || 0) > .5 ? 'zno' : '');
      if (t.pe) c += li(t.pe === 2 ? 'doenca' : 'praga', nomePraga(t, i), 'Perde a lavoura em ' + diasPraga(t) + ' dias', pc(t.pl) + '%', 'zno') + op('defensivos', 'Tratar', '', `IFC.tratar(${i})`, '›');
      if (seg) c += li('escudo', 'Tem seguro', 'Até ' + data(seg.endDate), mil(seg.lmi ?? seg.insuredValue)); else if (t.s === 2 && !t.dead) c += op('escudo', 'Fazer seguro', 'Recebe se o clima estragar', `TXT.seguro(${i})`, '›');
      if (D.length) c += h('Fique de olho') + '<ul>' + D.slice(0, 4).map(d => `<li>${d}</li>`).join('') + '</ul>';
      c += t.og === 2 ? op('organico', 'Orgânica com selo', 'Vende mais caro. Toque para sair', `cancelOrganicCertification(${i})`) : t.og === 1 ? op('organico', 'Virando orgânica', 'Faltam ' + organicDaysRemaining(t) + ' dias. Toque para desistir', `cancelOrganicConversion(${i})`) : t.s !== 2 ? op('organico', 'Virar orgânica', 'Um ano sem veneno e colhendo menos. Depois vende mais caro', `gconf('Virar gleba orgânica por R$ 8 mil?\\nPor um ano não pode usar veneno e colhe 25% menos. Depois ganha o selo e vende mais caro.',()=>orgGo(${i}))`, mil(8000)) : '';
    }
    c += li('poco', 'Chance de achar água', 'Se furar um poço aqui', pc(t.gw) + '%');
    const H = (t.hs || []).slice(-6).reverse(); if (H.length) c += `<details class="zd"><summary>${ic('relatorio')}<span>O que já aconteceu aqui</span><b>›</b></summary><div>${H.map(e => `<p><small>${data(e.d)}</small>${fala(e.t)}</p>`).join('')}</div></details>`;
    jan(tit, pap(c + foot));
  });

  /* ---------- culturas ---------- */
  const DICA = k => CTP[k].split('. ').filter(s => !/lençol|renovável/.test(s) || /^Consome/.test(s)).map(s => s.replace(/^Consome muita água:.*/, 'Gasta muita água')).join('. ').replace(/ \(muito nitrogênio\)/, '').replace(/Fixa nitrogênio e recupera/, 'Recupera').replace(/Fixa nitrogênio/, 'Recupera o solo').replace(/Fixa um pouco de nitrogênio/, 'Recupera um pouco o solo').replace(/espigamento/, 'formação da espiga').replace(/doenças fúngicas/gi, 'doenças').replace(/volátil/, 'que muda muito').replace(/Implantação cara|implantação cara/, 'caro para plantar').replace(/caro de implantar/, 'caro para plantar').replace(/implante a espaldeira uma vez/, 'plante uma vez').replace(/parreiral com espaldeira/, 'parreiral').replace(/produtividade declina/, 'produção cai').replace(/fere a produtividade/, 'diminui a colheita').replace(/ consecutivo/, ' seguido').replace(/\.?$/, '.');
  resumo('pick', function (g) {
    if (!g) return false; const L = culturas(), G = [['Para plantar agora', c => !c.lock && c.ok], ['Fora de época', c => !c.lock && !c.ok], ['Bloqueadas', c => c.lock]];
    jan('Culturas', pap('<p>Toque numa cultura para saber mais. O ganho é por gleba, com o preço de hoje.</p>' + G.map(([t, f]) => { const X = L.filter(f); return X.length ? h(t) + X.map(c => abre(c.k, c.n, c.lock ? 'Libera no nível ' + CROP_UNLOCK_LEVEL[c.k] : 'Plante em ' + zarcMonthsLabel(c.k).toLowerCase(), ganha(c), li('ampulheta', 'Tempo até colher', c.pf ? 'Colhe várias vezes sem plantar de novo' : '', c.d + ' dias') + li('cesta', 'Uma gleba dá', '', num(CR[c.k][4] * 10) + ' ' + uni(c.k)) + li('despesa', 'Gasto do começo ao fim', '', mil(c.cus)) + `<p>${DICA(c.k)}</p>` + (c.lock || c.nao ? '' : (c.ok ? '' : '<p>Fora de época dá para plantar, mas rende menos e não tem seguro nem empréstimo.</p>') + op('plantio', 'Plantar ' + c.n.toLowerCase(), '', `TXT.planta(${c.k})`, '›')), c.l < 0 ? 'zno' : 'zgo')).join('') : ''; }).join('') + pe('pick', [1])));
  });

  /* ---------- venenos, naturais e adubo ---------- */
  const ordem = { alta: 0, parcial: 1, baixa: 2 }, cab = (t, i) => `<p>${t.pe === 2 ? 'Doença' : 'Praga'}: <b>${nomePraga(t, i)}</b>. Você perde a lavoura em ${diasPraga(t)} dias.</p>`;
  resumo('defMenu', function (i) {
    const t = T[i], mt = t.s <= 2 && t.o && t.z === 0 && (t.wd || 0) > .03; if (!t.pe && !mt) return false; let c = t.og ? aviso('Lavoura orgânica: veneno faz perder o selo.') : '';
    if (t.pe) { const g = pestGroup(t, i); c += cab(t, i) + (t.pe === 1 ? INS : FUN).map(p => [p, p[2][g] || .1]).sort((a, b) => b[1] - a[1]).map(([p, e]) => op('pulverizador', p[0].replace(/ \(.*/, ''), FUNC[effWord(e)], `defDo(${i},${p[1]})`, mil(precoGo(1800, 'spray')))).join(''); }
    if (mt) {
      const hr = herbHR(), yr = gy(), cu = t.s === 2 && !t.dead, av = HM.map((x, m) => m).filter(m => HM[m][4] <= yr).sort((a, b) => HM[b][3] * (1 - hr[b]) - HM[a][3] * (1 - hr[a])), ln = m => op('pulverizador', HM[m][0], 'Tira ' + pc(HM[m][3] * (1 - hr[m])) + '% do mato' + (herbDano(m, t) ? '. Queima ' + pc(herbDano(m, t)) + '% da lavoura' : ''), `hdo(${i},${m})`, mil(precoGo(HM[m][2], 'spray')));
      const ok = av.filter(m => !herbDano(m, t)), ruim = av.filter(m => herbDano(m, t));
      c += h('Mato: ' + pc(t.wd) + '% da gleba') + op('capina', 'Capina com enxada', '5 dias de trabalho', `IFC.fecha(()=>{capi(${i})})`, mil(3900)) + (t.og ? '' : (cu ? `<p>Estes não queimam ${CR[t.k][1].toLowerCase()}. Troque de produto de vez em quando, para o mato não acostumar.</p>` : '') + ok.map(ln).join('') + (ruim.length ? `<details class="zd"><summary>${ic('atencao')}<span>Estes queimam a lavoura</span><b>${ruim.length}</b></summary><div>${ruim.map(ln).join('')}</div></details>` : ''));
    }
    jan(t.pe ? 'Venenos' : 'Contra o mato', pap(c + pe('defMenu', [i])));
  });
  resumo('bioMenu', function (i) {
    const t = T[i], bp = bioProt(t), nome = b => b[1].replace(/ \(.*/, ''), pr0 = b => mil(precoGo(bioCostOf(b), 'spray')), c0 = bp ? bom('Lavoura protegida até ' + data(bp.until) + '.') : '';
    if (!t.pe) return jan('Proteger a lavoura', pap(c0 + '<p>Solte antes de a praga chegar. Pode usar em lavoura orgânica.</p>' + [[1, 'Contra insetos'], [2, 'Contra doenças']].map(([q, n]) => h(n) + BIO.map((b, k) => [b, k]).filter(([b]) => b[2] === q).map(([b, k]) => op(b[5] ? 'crisopideo' : 'biologicos', nome(b), vis(b[7].split(/[;(]/)[0].trim()) + '. Protege ' + (b[5] ? 45 : 25) + ' dias', `bioDo(${i},${k})`, pr0(b))).join('')).join('') + pe('bioMenu', [i]))), undefined;
    const g = pestGroup(t, i), forte = (t.pl || 0) >= .6;
    jan('Naturais', pap(cab(t, i) + c0 + (forte ? aviso('A praga já está forte: os naturais podem falhar.') : '<p>Funcionam melhor no começo da praga. Pode usar em lavoura orgânica.</p>') + BIO.map((b, k) => [b, k, bioEff(b, t, i, g)]).filter(([b]) => b[2] === t.pe).sort((a, b) => b[2] - a[2]).map(([b, k, e]) => op(b[5] ? 'crisopideo' : 'biologicos', nome(b), FUNC[effWord(e)], `bioDo(${i},${k})`, pr0(b))).join('') + pe('bioMenu', [i])));
  });
  resumo('fertMenu', function (i) {
    const t = T[i]; if (t.s > 2 || !t.o || t.z || t.n >= 1) return false; const hv = PER.includes(t.k) && t.s === 2 ? 2 : 1, a = hv === 2 ? [70, 35, 25] : [50, 25, 15];
    jan('Adubar', pap(li('adubar', 'Adubo no solo', t.n < .3 ? 'Solo fraco' : t.n < .6 ? 'Solo médio' : 'Solo bom', pc(t.n) + '%') + (t.og ? '<p>Lavoura orgânica: só adubo natural.</p>' : op('laboratorio', 'Adubo químico', `Sobe ${a[0]}% na hora`, `fdo(${i},0)`, mil(precoGo(6000 * hv, 'fert')))) + op('organico', 'Adubo natural', `Sobe ${a[1]}% agora e mais ${a[2]}% em 40 dias. Segura a água no solo`, `fdo(${i},1)`, mil(precoGo(1600 * hv, 'fert'))) + pe('fertMenu', [i])));
  });

  /* ---------- pecuária ---------- */
  resumo('livHub', function () {
    if (!window.livApi) return false; const A = livApi, F = T.map((t, i) => i).filter(i => T[i] && T[i].s === 8 && A.LIV[T[i].sp]), auto = !!(S.liv && S.liv.auto), pd = CR.map((c, k) => k).filter(k => k >= NC && S.inv[k] > 0);
    jan('Animais', pap((F.length ? F.map(i => { const t = T[i], q = A.LIV[t.sp], v = A.ens(t), n = A.adults(v), pronto = n && window.livPronto && livPronto(t), st = !n ? 'Vazio: compre animais' : v.sick > 0 ? 'Animais doentes' : v.fed < 1 ? 'Falta ração' : pronto ? 'Pronto para vender' : 'Tudo bem. Saúde ' + Math.round(v.hl) + '%'; return op(ANI[q.id] || 'pecuaria', q.b + (q.id === 'corte' && v.mode ? ' (' + { cria: 'cria', recria: 'recria', engorda: 'engorda' }[v.mode] + ')' : ''), `<span class="${v.sick > 0 || (n && v.fed < 1) ? 'zno' : pronto ? 'zgo' : ''}">${st}</span>`, `livPanel(${i})`, num(n) + ' de ' + num(A.capOf(t))); }).join('') : '<p>Você ainda não cria animais.</p>')
      + op('construir', F.length ? 'Construir outra criação' : 'Construir a primeira criação', '', 'bpick()', '›') + (pd.length ? h('Guardado para vender') + pd.map(k => op('estoque', CR[k][1], num(S.inv[k]) + ' ' + uni(k), `TXT.vende(${k})`, 'Vender')).join('') : '') + (F.length ? op('ovos', 'Vender leite e ovos todo dia', '', `livAuto(${!auto});livHub()`, auto ? 'Ligado' : 'Desligado') : '')
      + li('milho', 'Ração comprada', 'Milho e soja do seu estoque são usados primeiro', A.feedKgPrice().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) + ' o kg') + pe('livHub', [], '', 'Preços do gado e mais')));
  }, 'pecuaria');

  /* ---------- cooperativa ---------- */
  resumo('coop', function () {
    const l = cl(), c = S.cp || (S.cp = { on: 0, vol: 0, yv: 0 }), p = v => Math.round(v * 100) + '%';
    if (!c.on) return jan('Cooperativa', pap('<p>Os produtores se juntam para comprar mais barato e vender melhor.</p>' + li('contrato', 'Para entrar', 'O dinheiro volta se você sair', fmt(5000)) + li('calendario', 'Todo mês', '', fmt(300)) + li('estrela', 'Você ganha', 'Desconto em adubo, veneno, máquinas e empréstimo. Quanto mais entrega, maior o desconto') + verde('Entrar', 'cjoin()', S.m < 5000) + pe('coop'))), undefined;
    const nx = l < 5 ? CT[l - 1] : 0, b0 = l > 1 ? CT[l - 2] : 0; fwdEnsure(); const fw = S.fw.filter(f => f.status === 'open');
    jan('Cooperativa', pap(`<p><b>Nível ${l} de 5</b> · ${LVN[l]}</p>` + bar(nx ? (c.vol - b0) / (nx - b0) * 100 : 100, '#5da41f') + `<p>${nx ? 'Venda mais ' + mil(Math.max(0, nx - c.vol)) + ' pela cooperativa para subir.' : 'Você chegou ao nível máximo.'}</p>` + h('Seus descontos') + li('adubar', 'Semente, adubo e veneno', '', p(DI[l])) + li('maquinas', 'Serviço de máquina', '', p(DS[l])) + li('ferramentas', 'Comprar máquina', '', p(DIm[l])) + li('mercado', 'Vender por aqui paga a mais', '', p(DP[l]))
      + ((S.cc || []).length ? h('Pedidos') + S.cc.map((x, j) => op('contrato', num(x.q) + ' ' + uni(x.k) + ' de ' + CR[x.k][1].toLowerCase(), 'Até ' + data(x.d) + (S.inv[x.k] < x.q ? '. Você tem ' + num(S.inv[x.k]) : '. Toque para entregar'), `cdel(${j})`, mil(marketChannelPrice(x.k, 'contracts') * x.m * x.q))).join('') : '')
      + h('Combinar o preço antes') + '<p>Garanta o preço de hoje e entregue depois.</p>' + fw.map(f => op('contrato', num(f.q) + ' ' + uni(f.k) + ' de ' + CR[f.k][1].toLowerCase(), 'Até ' + data(f.d) + '. Já entregou ' + num(f.delivered || 0) + '. Toque para entregar agora', `fwdDeliverNow(${f.id})`, mil(f.p * f.q))).join('') + op('contrato', 'Combinar um preço', '', 'fwdOpen()', '›') + pe('coop', [], lk('Sair da cooperativa', "gconf('Sair da cooperativa?\\nVocê recebe os R$ 5 mil de volta e perde os descontos.',()=>cjoin(),'Sair')"))));
  });

  /* ---------- custos ---------- */
  resumo('custosJan', function () {
    LG = -1; const an = CUA === 'p', X = []; T.forEach((t, i) => {
      if (!t || typeof t !== 'object') return; const g = cuGasto(t.cu);
      if (an) { if (t.s !== 8 || !(Number(t.lv && t.lv.n) > 0 || g > 0)) return; const f = livCustoInfo(i), it = f && cuItemLiv(i, t, false); if (it) X.push({ i, k: ANI[livApi.LIV[t.sp].id] || 'pecuaria', n: vis(f.nome.replace(' — ', ', ')), g, b: f.q > 0 ? (it.ruim ? 'Dá prejuízo' : 'Dá lucro') : 'Sem venda ainda', cl: f.q > 0 ? (it.ruim ? 'zno' : 'zgo') : '' }); return; }
      if (!isFarmPlot(t) || !(t.s === 2 || (t.s === 1 && g > 0))) return;
      if (t.s === 1 || t.dead) return X.push({ i, k: t.dead ? 'caveira' : 'arar', n: t.dead ? CR[t.k][1] + ' perdido' : 'Terra arada', g, b: t.dead ? '−' + mil(g) : '', cl: 'zno' });
      const q = colheitaPrev(t, t.k), falta = t.cu && t.cu.c && t.cu.c.col > 0 ? 0 : colheitaCustoPrev(t, t.k, q), l = q * pr(t.k) - g - falta; X.push({ i, k: t.k, n: CR[t.k][1], g, falta, b: (l < 0 ? 'Perde ' : 'Ganha ') + mil(Math.abs(l)), cl: l < 0 ? 'zno' : 'zgo' });
    });
    jan('Custos', pap(`<div class="zb3">${[['l', 'Lavouras'], ['p', 'Animais']].map(([v, n]) => `<button type="button" class="zop ${CUA === v ? 'sl' : ''}" onclick="custosAba('${v}')">${n}</button>`).join('')}</div>` + (X.length ? li('despesa', 'Gasto até hoje', '', fmt(X.reduce((a, x) => a + x.g, 0))) + `<p>${an ? 'Se vender com o preço de hoje:' : 'Quanto sobra se vender com o preço de hoje:'}</p>` + X.map(x => `<button type="button" class="zop" onclick="gl(${x.i});IFC.painel(${x.i})">${typeof x.k === 'number' ? im(x.k) : ic(x.k)}<span>${x.n}<small>Gastou ${mil(x.g)}${x.falta ? ', falta ' + mil(x.falta) + ' da colheita' : ''}</small></span><b class="${x.cl}">${x.b}</b></button>`).join('') : `<p>${an ? 'Você não tem animais.' : 'Nenhuma lavoura plantada.'}</p>`) + pe('custosJan', [], '', 'Ver cada gasto')));
  });

  /* ---------- metas ---------- */
  resumo('metas', function () {
    if (!S) return false; normalizeGoalProgress(); const lv = highestUnlockedGoalLevel(), feito = i => S.gd && S.gd[lv * 10 + i], G = GO_LEVELS[lv].map((g, i) => [g, i]), n = G.filter(([, i]) => feito(i)).length, r = goalRewardAmount(lv);
    jan('Metas', pap(`<p><b>Etapa ${lv + 1} de 15</b> · ${GO_LEVEL_NAMES[lv]}</p>` + bar(n * 10, '#5da41f') + `<p>${n} de 10 feitas. Cada uma dá ${mil(r)}.</p>` + G.sort((a, b) => !!feito(a[1]) - !!feito(b[1])).map(([g, i]) => `<div class="zi2" style="${feito(i) ? 'opacity:.55' : ''}">${ic(feito(i) ? 'confirmado' : 'metas')}<span>${fala(g[1])}</span><b></b></div>`).join('') + pe('metas', [], '', 'Ver todas as etapas')));
  });

  /* ---------- notícias ---------- */
  let SO = 0;
  resumo('newsWin', function () {
    if (!S) return false; if (!Array.isArray(S.news)) { ORI.newsWin(); if (!Array.isArray(S.news)) return; } const meu = k => T.some(t => t && t.o && t.s === 2 && t.k === k) || S.inv[k] > 0, L = S.news.filter(n => !SO || (n.k != null && n.k >= 0 && meu(n.k))).slice(0, 15);
    jan('Notícias', pap(`<div class="zb3">${['Todas', 'Do que eu produzo'].map((n, j) => `<button type="button" class="zop ${SO === j ? 'sl' : ''}" onclick="TXT.noticias(${j})">${n}</button>`).join('')}</div>` + (L.map(n => abre(n.k != null && n.k >= 0 && n.k < NC ? n.k : 'jornal', fala(n.h), data(n.d), n.dir > 0 ? '▲' : '▼', `<p>${fala(n.x)}</p>`)).join('') || '<p>Nenhuma notícia por enquanto. Saem todo começo de mês.</p>') + pe('newsWin')));
  });

  /* ---------- fazenda e salvar ---------- */
  resumo('fz', function () {
    if (!S) return false; const nx = FARML_REVENUE_LEVELS[S.farmLevel + 1], a = FARML_REVENUE_LEVELS[S.farmLevel] || 0, dif = S.dif == null ? 1 : S.dif;
    jan('Sua fazenda', pap(`<p><b>${hudEsc(S.fname || 'Minha Fazenda')}</b> · nível ${S.farmLevel + 1}</p>` + (nx ? bar((S.rev - a) / (nx - a) * 100, '#5da41f') + `<p>Venda mais ${mil(Math.max(0, nx - S.rev))} para subir de nível e liberar culturas.</p>` : '<p>Você chegou ao nível máximo.</p>') + li('dinheiro', 'Dinheiro na mão', '', fmt(S.m)) + li('casa_fazenda', 'A fazenda vale', 'Já sem as dívidas', mil(farmBalanceSheet().netWorth)) + li('local', 'Glebas', '', T.filter(isFarmPlot).length)
      + op('salvar', 'Salvar ou abrir jogo', '', 'saves()', '›') + op('atencao', 'Geada forte, enchente e tornado', '', 'togExt()', S.ext === 0 ? 'Desligado' : 'Ligado') + `<b>Dificuldade</b><div class="zb3">${DIFN.map((n, i) => `<button type="button" class="zop ${dif === i ? 'sl' : ''}" style="flex-basis:40%" onclick="setDif(${i})">${n}</button>`).join('')}</div>` + op('novo', 'Começar outro jogo', '', 'scn()', '›') + op('inicio', 'Tela inicial', '', 'goHome()', '›') + pe('fz')));
  });
  resumo('saves', function () {
    if (!S) return false; let c = `<label for="fnm2"><b>Nome da fazenda</b></label><input class="zcp" id="fnm2" maxlength="24" value="${hudEsc(S.fname || 'Minha Fazenda')}" oninput="setName(this.value)"><p>O jogo salva sozinho. Aqui você guarda cópias.</p>`;
    for (let n = 1; n <= 3; n++) { let raw = null, v = null, ok = false; try { raw = localStorage.getItem('fchSlot' + n); if (raw) { v = JSON.parse(raw); ok = validSave(v); } } catch (e) {} c += `<div class="zslot"><b>Cópia ${n}</b><br>${ok ? hudEsc(v.S.fname || 'Fazenda') + ', ' + fdate(v.S.d) + ', ' + fmt(v.S.m) : raw ? 'Não abre: está com defeito' : 'Vazia'}<div class="zb3"><button type="button" class="zop" onclick="saveSlot(${n})">Guardar</button>${ok ? `<button type="button" class="zop" onclick="loadSlot(${n})">Abrir</button>` : ''}${raw ? `<button type="button" class="zop" onclick="delSlot(${n})">Apagar</button>` : ''}</div></div>`; }
    jan('Salvar', pap(c + h('Levar para outro aparelho') + op('exportar', 'Guardar em um arquivo', '', 'exportSaves()', '') + op('importar', 'Abrir um arquivo', '', "document.getElementById('importSaveFile').click()", '') + '<input id="importSaveFile" type="file" accept=".json,application/json" style="display:none" onchange="importSaves(this)">'));
  });

  /* ---------- agrônomo: a fala curta e o que fazer; as contas ficam em "Ver detalhes" ---------- */
  const AT = [[/Próxima visita: NaN.NaN.NaN\./, ''], [/Comercialização/, 'O que vender'], [/Fluxo de caixa/, 'O dinheiro vai dar?'], [/Diagnóstico das lavouras/, 'Como estão as lavouras'], [/Plano de trabalho/, 'Combinados'], [/Riscos da safra/, 'Riscos'], [/Ganho líquido estimado/, 'Ganho estimado'], [/Valor protegido/, 'Evita perder'], [/reserva técnica/g, 'reserva'], [/Confiança técnica/, 'Confiança'], [/in natura/g, 'sem processar'], [/de desembolso/g, 'de gasto'], [/Desembolso/g, 'Gasto'], [/comercialização/g, 'venda'], [/diagnóstico das lavouras/g, 'como estão as lavouras'], [/fluxo de caixa/g, 'o dinheiro da fazenda']];
  const _at = window.atJan;
  if (_at) window.atJan = function () {
    _at.apply(this, arguments); const w = $w('.w'); if (!novo() || !w || !w.classList.contains('atj')) return; const b = w.querySelector('.wb');
    const tw2 = document.createTreeWalker(w, NodeFilter.SHOW_TEXT); let n; while ((n = tw2.nextNode())) { let v = n.nodeValue; for (const [a, c] of AT) v = v.replace(a, c); if (v !== n.nodeValue) n.nodeValue = v; }
    let esc = 0; const some = e => { e.classList.add('zes'); esc++; };
    b.querySelectorAll('.at-fala>p').forEach((p, j) => { if (j > 2) some(p); });
    b.querySelectorAll('.at-c').forEach(c => { const P = [...c.querySelectorAll(':scope>p')], f = P.find(p => /^O que fazer/.test(p.textContent.trim())); P.forEach((p, j) => { if (f ? p !== f : j > 0) some(p); }); });
    b.querySelectorAll('h4').forEach(e => { let x = e.nextElementSibling, vis1 = false; while (x && !x.matches('h4,.at-pe')) { if (!x.matches('.at-t,.at-rol,.at-n,.zes')) vis1 = true; x = x.nextElementSibling; } if (!vis1) some(e); }); esc += b.querySelectorAll('.at-t,.at-rol').length;
    if (!esc) return; b.classList.add('zcurto'); const q = document.createElement('p'); q.style.textAlign = 'center'; q.innerHTML = '<button type="button">Ver detalhes</button>'; q.firstChild.onclick = () => { const on = b.classList.toggle('zcurto'); q.firstChild.textContent = on ? 'Ver detalhes' : 'Ver resumo'; };
    const fim = b.querySelector(':scope>.at-pe'); fim ? b.insertBefore(q, fim) : b.appendChild(q);
  };

  /* ---------- ajuda das interfaces novas ---------- */
  const FT = {"Atela": "extras/ajuda/A-tela.webp?v=6cb85889", "Agleba": "extras/ajuda/A-gleba.webp?v=9b808390", "Atratar": "extras/ajuda/A-tratar.webp?v=769378a2", "Aplantar": "extras/ajuda/A-plantar.webp?v=88a142a1", "Amercado": "extras/ajuda/A-mercado.webp?v=2c1cb9ed", "Aanimais": "extras/ajuda/A-animais.webp?v=ba893176", "Amenu": "extras/ajuda/A-menu.webp?v=1136da7e", "Aplacar": "extras/ajuda/A-placar.webp?v=e373cb13", "Btela": "extras/ajuda/B-tela.webp?v=9bbec6bd", "Bgleba": "extras/ajuda/B-gleba.webp?v=6913878e", "Btratar": "extras/ajuda/B-tratar.webp?v=60d7e9d2", "Bplantar": "extras/ajuda/B-plantar.webp?v=b20e9f8f", "Bmercado": "extras/ajuda/B-mercado.webp?v=f8f649e5", "Banimais": "extras/ajuda/B-animais.webp?v=263c9010", "Bmenu": "extras/ajuda/B-menu.webp?v=33b5898c", "Bplacar": "extras/ajuda/B-placar.webp?v=6fde8b57", "Ctela": "extras/ajuda/C-tela.webp?v=07958c34", "Cgleba": "extras/ajuda/C-gleba.webp?v=f9370bd3", "Ctratar": "extras/ajuda/C-tratar.webp?v=29040318", "Cplantar": "extras/ajuda/C-plantar.webp?v=a0c7cf71", "Cmercado": "extras/ajuda/C-mercado.webp?v=30ddaef7", "Canimais": "extras/ajuda/C-animais.webp?v=8e7bd898", "Cmenu": "extras/ajuda/C-menu.webp?v=00d68b37", "Cplacar": "extras/ajuda/C-placar.webp?v=81f2e811", "Dtela": "extras/ajuda/D-tela.webp?v=c09873f8", "Dgleba": "extras/ajuda/D-gleba.webp?v=88e75c96", "Dtratar": "extras/ajuda/D-tratar.webp?v=969d13bd", "Dplantar": "extras/ajuda/D-plantar.webp?v=3b50c9fc", "Dmercado": "extras/ajuda/D-mercado.webp?v=903001f2", "Danimais": "extras/ajuda/D-animais.webp?v=cac7449c", "Dmenu": "extras/ajuda/D-menu.webp?v=80972071", "Dplacar": "extras/ajuda/D-placar.webp?v=7984a8fe"}, foto = (k, alt) => FT[modo() + k] ? `<img class="zft" src="${FT[modo() + k]}" alt="${alt}" loading="lazy">` : '';
  const BOT = {
    A: [['casa_fazenda', 'Menu com tudo'], ['mercado', 'Mercado'], ['construir', 'Construir, comprar terra e plantar várias glebas'], ['avisos', 'O que precisa de você agora'], ['dinheiro', 'Seu dinheiro e sua fazenda'], ['pausa', 'Parar o tempo. Ao lado fica a velocidade']],
    B: [['construir', 'Construir e comprar terra'], ['plantio', 'Plantar várias glebas'], ['pecuaria', 'Animais'], ['mercado', 'Mercado'], ['banco', 'Banco'], ['mapa', 'Ver água, adubo e pragas no mapa'], ['jogo', 'Menu com tudo'], ['pausa', 'Parar o tempo. Ao lado fica a velocidade']],
    C: [['construir', 'Construir e comprar terra'], ['pecuaria', 'Animais'], ['mercado', 'Mercado'], ['banco', 'Banco'], ['avisos', 'O que precisa de você agora'], ['jogo', 'Mais: menu com tudo'], ['pausa', 'Parar o tempo. Ao lado fica a velocidade']],
    D: [['mercado', 'Mercado'], ['plantio', 'Plantar várias glebas'], ['construir', 'Construir e comprar terra'], ['mapa', 'Ver água, adubo e pragas no mapa'], ['jogo', 'Menu com tudo'], ['pausa', 'Parar o tempo. Ao lado fica a velocidade']]
  };
  const bal = () => modo() === 'A' || modo() === 'C';
  function ajuda(noInicio) {
    const ol = a => '<ol>' + a.map(x => `<li>${x}</li>`).join('') + '</ol>', ul = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>', B = modo() === 'atual' ? 'A' : modo();
    const TP = [
      ['estrela', 'Como começar', ol(['Toque numa gleba verde da sua fazenda e escolha <b>Arar</b>.', 'Toque nela de novo e escolha <b>Plantar</b>. A lista mostra quanto cada cultura deve render.', 'Espere crescer. Se aparecer um aviso, toque nele.', 'Quando ficar pronta, toque em <b>Colher</b>.', 'Abra o <b>Mercado</b>, escolha o produto e quanto quer vender.']) + foto('plantar', 'Escolher o que plantar') + '<p>Guarde uns R$ 40 mil para as contas das primeiras safras.</p>'],
      ['ajustes', 'O que é cada botão', foto('tela', 'Tela do jogo') + BOT[B].map(([k, t]) => li(k, t)).join('')],
      ['capina', 'Cuidar da lavoura', foto('gleba', 'Painel de uma lavoura') + '<p>Toque na lavoura. Aparece só o que dá para fazer nela.</p>' + ul([bal() ? 'O balão em cima da gleba mostra o que ela precisa. No balão de colheita, um toque já colhe.' : 'A placa em cima da gleba mostra o que ela precisa.', 'Depois de arar, plantar, regar ou colher, toque em <b>Repetir</b> para fazer o mesmo nas outras.'])],
      ['praga', 'Pragas e mato', foto('tratar', 'Tratar uma praga') + ul(['Praga sem tratar mata a lavoura. O painel mostra quantos dias faltam.', '<b>Tratar</b> mostra o melhor veneno e o melhor natural, com o preço.', '<b>Proteger</b> solta os naturais antes de a praga chegar.', 'Trate logo: praga que fica na lavoura diminui a colheita.', 'Não repita a mesma cultura na mesma gleba nem encha a fazenda com uma só: chama praga e colhe menos.'])],
      ['agua', 'Água e adubo', ul(['Sem chuva, a planta passa sede e a colheita diminui. Toque em <b>Regar</b>.', 'Para regar sozinho: construa um <b>poço</b> e instale a <b>irrigação</b> nele.', 'Com pouco adubo colhe menos. Soja, feijão e alfafa melhoram o solo.'])],
      ['mercado', 'Vender bem', foto('mercado', 'Tela do Mercado') + ul(['Veja se o preço está subindo ou caindo antes de vender.', 'O gráfico mostra os meses em que o preço costuma subir e cair.', 'Compare o preço atual com o preço mínimo para não ter prejuízo.', 'Verdura e fruta estragam: venda logo ou construa a câmara fria.', 'A <b>cooperativa</b> dá desconto e paga um pouco mais.', 'Vendeu? Os caminhões vêm buscar. O dinheiro entra na hora.'])],
      ['pecuaria', 'Criar animais', foto('animais', 'Tela dos animais') + ol(['Em <b>Construir</b>, escolha um curral, uma granja ou um tanque.', 'Toque nele e compre os animais.', 'Tenha milho e soja guardados: a ração fica mais barata.', 'Vacine e chame o veterinário de vez em quando.', 'Venda quando aparecer <b>pronto para vender</b>.'])],
      ['banco', 'Banco e seguro', ul(['O empréstimo <b>para plantar</b> só é pago depois da colheita.', 'Pagar em dia aumenta a confiança do banco e baixa os juros.', 'O <b>seguro</b> paga quando o clima estraga a lavoura. Praga não entra. Para fazer junto, marque <b>Plantar com seguro</b> na hora de plantar.', 'Se faltar dinheiro, a conta fica atrasada e a dívida cresce.'])],
      ['construir', 'Crescer a fazenda', ul(['Terra: abra <b>Construir</b> e toque em <b>Comprar ou vender terra</b>.', 'Para mudar uma construção de lugar, toque nela e em <b>Mover construção</b> ou <b>Mudar de lugar</b>. Os animais vão junto.', 'Quanto mais você vende, mais sobe de nível e libera culturas.', 'Complete as <b>metas</b> para ganhar dinheiro.', 'O <b>agrônomo</b> visita a cada 3 meses e diz o que fazer primeiro.'])],
      ['trofeu', 'Placar das fazendas', foto('placar', 'Tela do Placar') + ul(['Veja se a sua fazenda está entre as <b>10 melhores</b>.', 'Tem a mais valiosa, a mais rentável, a que mais produz e uma disputa para cada cultura e produto.', 'Abra o menu e toque em <b>Placar</b>. Para entrar, toque em <b>Participar do placar</b> e escolha um nome para a fazenda.', 'Dá para sair quando quiser.']) + '<p class="zmut">As fazendas da foto são de exemplo.</p>'],
      ['controles', 'Trocar a interface', '<p>Abra o menu, depois <b>Ajustes</b> e <b>Interface</b>. Dá para trocar a qualquer hora sem perder nada.</p>']
    ];
    return '<p>Toque num assunto:</p>' + TP.map(([k, t, c]) => abre(k, t, '', '›', c)).join('') + (noInicio ? '<div class="zpe"><button type="button" onclick="TXT.ajudaToda()">Ajuda completa</button><button type="button" onclick="closeIntroModal()">Fechar</button></div>' : pe('helpMenu', [], '', 'Ajuda completa')) + '<p class="zmut" style="text-align:center">A ajuda completa explica tudo com mais detalhes.</p>';
  }
  /* para a Ajuda completa (ajuda-jogo.js): as telas, os passos e as fotos da interface em uso */
  function telas() {
    const m = modo(), B = BOT[m], F = (k, t) => FT[m + k] ? [FT[m + k], t] : null, ul = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
    const fig = (k, t) => F(k, t) ? `<figure class="hl-fig narrow"><div class="hl-img"><img class="hl-nova" src="${FT[m + k]}" alt="${t}"></div><figcaption>${t}</figcaption></figure>` : '';
    const NM = { A: 'Balões', B: 'Janelinhas', C: 'Madeira', D: 'Tela cheia' }[m], bt = B.map(([k, t]) => li(k, t)).join('');
    return {
      fotos: { 'mapa-inicial': F('tela', 'Tela do jogo'), 'mapa-lavoura': F('tela', 'Os avisos aparecem em cima das glebas'), mercado: F('mercado', 'Mercado: gráfico do ano, tendência, estoque e preço mínimo'), pecuaria: F('animais', 'Suas criações, uma embaixo da outra'), lupa: F('gleba', 'Tocando na gleba: como ela está e o que dá para fazer'), placar: F('placar', 'Placar (fazendas de exemplo)'), jogo: F('menu', 'O menu do jogo'), 'agro-botao': null, guia: F('plantar', 'Escolher a cultura: quanto custa e quanto deve render') },
      passos: '<ol>' + ['<b>Veja o dinheiro e a data</b> no alto. Toque na pausa sempre que quiser pensar.', '<b>Arar:</b> toque numa gleba verde da sua fazenda e em <b>Arar</b>. Se ela já está marrom, pule este passo.', '<b>Plantar:</b> toque na gleba arada e em <b>Plantar</b>. Comece pela aba das culturas <b>da época</b>. O preço sai do caixa na hora.', '<b>Seguro:</b> se quiser, marque <b>Plantar com seguro</b>.', '<b>Espere crescer.</b> Se faltar chuva, toque na lavoura e em <b>Regar</b>.', '<b>Olhe os avisos</b> em cima das glebas. Praga precisa ser tratada logo: toque na lavoura e em <b>Tratar</b>.', bal() ? '<b>Colher:</b> toque no balão de colheita.' : '<b>Colher:</b> quando aparecer o sinal verde, toque na lavoura e em <b>Colher</b>.', '<b>Vender:</b> abra o <b>Mercado</b>, escolha o produto, olhe o preço e venda uma parte.', '<b>Guarde uns R$ 40 mil</b> antes de comprar terra ou construir.', '<b>Metas:</b> estão no menu. As primeiras ensinam o jogo e pagam R$ 2.000 cada.'].map(x => `<li>${x}</li>`).join('') + '</ol>' + fig('plantar', 'Escolher o que plantar'),
      tela: [
        ['mapa', `A tela principal (${NM})`, fig('tela', 'Tela do jogo na interface ' + NM) + bt],
        ['ferr', 'Tocar numa gleba', '<p>Toque em qualquer gleba, construção ou criação. Aparece só o que dá para fazer nela.</p>' + fig('gleba', 'Painel de uma lavoura') + ul(['<b>Lavoura:</b> regar, adubar, capinar, proteger, tratar e colher.', '<b>Terra vazia:</b> arar, plantar e construir.', '<b>Mata:</b> abrir (R$ 25 mil). Guarde 20% da fazenda como mata.', 'Depois de arar, plantar, regar ou colher, toque em <b>Repetir</b> para fazer o mesmo nas outras.'])],
        ['sinais', 'Os avisos do mapa', '<p>' + (bal() ? 'Os <b>balões</b> mostram o que cada gleba precisa: colher, tratar, regar ou plantar. No balão de colheita, um toque já colhe.' : 'As <b>placas</b> mostram o que cada gleba precisa. A verde é lavoura pronta. A de praga pede ação logo.') + '</p>' + fig('tratar', 'Praga: o melhor veneno e o melhor natural, com o preço') + ul(['<b>Avisos</b>, no menu, junta tudo o que precisa de você. Toque em <b>Ir</b> para chegar à gleba.', '<b>Mapa</b>, no menu, pinta as glebas pela água, pelo adubo, pelas pragas, pelo mato ou pelo preço da terra.'])],
        ['janelas', 'O menu', fig('menu', 'O menu do jogo') + ul(['<b>Construir:</b> curral, silo, poço, irrigação e fábrica, e também comprar ou vender terra.', '<b>Animais, Banco, Máquinas e Cooperativa:</b> cada um na sua janela.', '<b>Custos:</b> quanto cada gleba e cada criação gastou e rendeu.', '<b>Preços e Notícias:</b> ajudam a escolher a hora de vender.', '<b>Agrônomo:</b> a última visita e os combinados.', '<b>Metas e Placar:</b> prêmios em dinheiro e a disputa com outras fazendas.', '<b>Culturas:</b> época, custo e lucro de cada uma.', '<b>Ajustes:</b> interface, som, tela cheia, desenhos em alta ou retrô.'])],
        ['mover', 'Mover o mapa, zoom e velocidade', ul(['<b>Arraste</b> com o dedo ou o mouse para mover. Use dois dedos ou a roda do mouse para o zoom.', '<b>Pausa e velocidade</b> ficam no alto. Toque na data para escolher de 1× a 8×.', 'Com uma janela aberta, o tempo para.'])]
      ]
    };
  }
  resumo('helpMenu', function () { jan('Ajuda', pap(ajuda())); });
  const _hi = window.helpIntro;
  if (_hi) window.helpIntro = function () { if (!novo()) return _hi.apply(this, arguments); openIntroModal(`<div class="ifr A" style="background:#fff6dc;padding:8px 10px;font-weight:normal">${ajuda(1)}</div>`); const t = $('introModalTitle'); if (t) t.textContent = '❓ Ajuda'; };

  /* janelas sem resumo próprio (criações, preço combinado, avisos do banco...): só troca as palavras difíceis */
  const _win = win;
  window.win = win = function () { _win.apply(this, arguments); if (!novo() || DET) return; const w = $w('.w'); if (w && !w.querySelector('.ifr') && !w.querySelector('svg')) troca(w); };

  /* janelas que se redesenham sozinhas (adiantar pagamento, por exemplo) */
  const alvo = $('win'); if (alvo) new MutationObserver(() => { if (!novo() || DET || !wo || $w('.ifr') || $w('svg')) return; troca(alvo); }).observe(alvo, { childList: true, subtree: true, characterData: true });

  window.TXT = {
    det: (nome, args) => { cw(); DET = nome; window[nome].apply(null, args || []); },
    obra: k => { const b = BL[k], w = b[3] === 10; irrPreview = null; bl = k; tool = 'build'; ov = w ? 3 : 0; cw(); ui(); toast(w ? 'Toque numa gleba sua. Quanto mais azul, mais água' : b[3] === 12 ? 'Toque no poço' : 'Toque numa gleba vazia sua'); },
    vendeMaq: k => { const a = IM.find(x => x[0] === k); gconf('Vender ' + a[2].toLowerCase() + '?\nVocê recebe ' + fmt(machineValue(k)) + '.', () => bm(k), 'Vender'); },
    compraMaq: k => { const a = IM.find(x => x[0] === k); if (k === 'h' && (Number(S.farmLevel) || 0) < 2) return bm(k); gconf('Comprar ' + a[2].toLowerCase() + '?\nCusta ' + fmt(a[3] * (1 - DIm[cl()] - (S.fm > S.d ? .25 : 0))) + '.', () => bm(k), 'Comprar'); },
    seguro: i => { insuranceSelectedPlot = i; if (T[i].s === 2) insuranceCropSelection = T[i].k; bk('insurance'); },
    planta: k => { cw(); IFC.plantar(-1); IFC.escolhe(k); }, vende: k => { MKk = k; mkt(k < NC ? 'v' : 'a'); }, noticias: j => { SO = j; newsWin(); }, ajudaToda: () => _hi(), telas
  };
})();
