/* Escolinha: conteúdos de estudo no mesmo design do app. Para incluir um novo, adicione um item em ESCOLINHA (index.html) e uma função aqui. */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const pts = (v) => v.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (_) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };

/* ---------- 24 setups ---------- */
function montarSetups(raiz) {
  const estudados = new Set(load('tj-setups', []));
  let familia = 'Todos', busca = '';
  raiz.innerHTML = `
    <section class="card dark"><p class="label">Escolinha</p><h2 class="e-tit">24 setups de entrada</h2>
      <p class="e-txt">Setup não é o desenho. É contexto + localização + gatilho + stop + espaço para o alvo. Toque no desenho para ampliar.</p>
      <p class="e-prog"><b id="s-prog">0 de 24 estudados</b></p><div class="e-barra"><i id="s-barra"></i></div></section>
    <section class="card"><h2 class="h">Anatomia da decisão</h2>
      <ol class="e-passos e-bloco"><li><b>Contexto</b> Tendência, lateralização, VWAP e correlações dão o viés.</li><li><b>Localização</b> Suporte, resistência, zona ou linha relevante.</li><li><b>Gatilho</b> Fechamento, rejeição, follow-through ou reteste.</li><li><b>Stop</b> Onde a ideia foi provada errada.</li><li><b>Alvo</b> Espaço livre e risco em reais conferidos.</li></ol></section>
    <section class="card"><label class="field">Buscar setup<input id="s-busca" type="search" placeholder="nome, família ou palavra" autocomplete="off"></label>
      <div class="esub" id="s-fam" role="group" aria-label="Filtrar por família"></div><p class="label" id="s-cont" aria-live="polite"></p></section>
    <div id="s-lista" class="e-lista"></div>
    <section class="card"><h2 class="h">Calculadora de risco</h2><p class="label">1 tick = 5 pontos. 1 ponto = R$ 0,20 por contrato. Logo, 1 tick = R$ 1,00 por contrato, antes dos custos.</p>
      <div class="fields" style="margin-top:10px"><label class="field">Entrada<input id="sc-e" type="number" inputmode="decimal" step="5" value="132005"></label><label class="field">Stop<input id="sc-s" type="number" inputmode="decimal" step="5" value="131955"></label><label class="field">Alvo<input id="sc-t" type="number" inputmode="decimal" step="5" value="132105"></label><label class="field">Contratos<input id="sc-n" type="number" inputmode="numeric" min="1" step="1" value="1"></label></div>
      <p class="cdecisao" id="sc-r" aria-live="polite" style="margin-top:12px"></p></section>
    <section class="card"><h2 class="h">Como estudar</h2><ol class="e-passos e-bloco"><li><b>Olho</b> Uma família por dia; encontre 10 exemplos em gráficos passados.</li><li><b>Pausa</b> Esconda o futuro e escreva entrada, stop e invalidação.</li><li><b>Replay</b> Avance candle a candle e registre o follow-through.</li><li><b>Diário</b> Anote contexto, gatilho, risco e o erro principal.</li></ol>
      <p class="label" style="margin-top:10px">Comece por Pullback, Rompe e Retesta e Falso Rompimento. Material educacional; nenhum setup garante resultado.</p></section>
    <dialog id="s-zoom" class="e-zoom" aria-label="Desenho ampliado"><img id="s-zoom-img" alt=""><button type="button" class="ghost" id="s-zoom-x">Fechar</button></dialog>`;
  const $ = (id) => raiz.querySelector('#' + id);
  const fam = $('s-fam');
  ['Todos', ...SETUP_FAMILIAS].forEach((f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = f; b.dataset.f = f; fam.appendChild(b); });
  const lista = $('s-lista');
  lista.innerHTML = SETUPS.map((s) => `<article class="card e-setup" data-id="${s.id}" data-fam="${esc(s.familia)}" data-q="${esc(norm(s.nome + ' ' + s.familia + ' ' + s.sub + ' ' + s.campos.map((c) => c[1]).join(' ')))}">
    <div class="e-cab"><h3 class="h" style="margin:0">${esc(s.nome)}</h3><span class="e-lado ${s.lado}">${s.lado}</span></div>
    <p class="label">${esc(s.familia)} · ${esc(s.sub)}</p>
    <button type="button" class="e-img" aria-label="Ampliar desenho de ${esc(s.nome)}"><img src="escolinha/${s.img}" alt="Desenho do setup ${esc(s.nome)}" loading="lazy"></button>
    <p class="e-lembrar"><b>Para lembrar</b> ${esc(s.lembrar)}</p>
    <details><summary>Como ler, entrar e sair</summary><dl>${s.campos.map((c) => `<dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd>`).join('')}</dl></details>
    <div class="ccheck"><label><input type="checkbox" ${estudados.has(s.id) ? 'checked' : ''}> Já estudei este setup</label></div></article>`).join('');
  const aplicar = () => {
    const q = norm(busca.trim()); let n = 0;
    lista.querySelectorAll('.e-setup').forEach((c) => { const ok = (familia === 'Todos' || c.dataset.fam === familia) && (!q || c.dataset.q.includes(q)); c.hidden = !ok; if (ok) n++; });
    fam.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === familia)));
    $('s-cont').textContent = n + (n === 1 ? ' setup' : ' setups');
  };
  const prog = () => { $('s-prog').textContent = estudados.size + ' de 24 estudados'; $('s-barra').style.width = (estudados.size / 24 * 100) + '%'; save('tj-setups', [...estudados]); };
  $('s-busca').addEventListener('input', (e) => { busca = e.target.value; aplicar(); });
  fam.addEventListener('click', (e) => { if (e.target.dataset.f) { familia = e.target.dataset.f; aplicar(); } });
  lista.addEventListener('change', (e) => { const id = +e.target.closest('.e-setup').dataset.id; e.target.checked ? estudados.add(id) : estudados.delete(id); prog(); });
  lista.addEventListener('click', (e) => { const b = e.target.closest('.e-img'); if (b) { const im = b.querySelector('img'); $('s-zoom-img').src = im.src; $('s-zoom-img').alt = im.alt; $('s-zoom').showModal(); } });
  $('s-zoom-x').onclick = () => $('s-zoom').close();
  $('s-zoom').addEventListener('click', (e) => { if (e.target === $('s-zoom')) $('s-zoom').close(); });
  const calc = () => {
    const [e, s, t, n] = ['sc-e', 'sc-s', 'sc-t', 'sc-n'].map((i) => Number($(i).value)); const out = $('sc-r');
    if (![e, s, t, n].every(Number.isFinite) || n < 1 || e === s) { out.textContent = 'Confira os valores: entrada e stop precisam ser diferentes e deve haver ao menos 1 contrato.'; return; }
    const r = Math.abs(e - s), g = Math.abs(t - e);
    out.innerHTML = `Risco: <b>${pts(r)} pts = ${brl(r * .2 * n)}</b><br>Alvo: <b>${pts(g)} pts = ${brl(g * .2 * n)}</b><br>Alvo/risco: <b>${(g / r).toFixed(2).replace('.', ',')} : 1</b>`;
  };
  ['sc-e', 'sc-s', 'sc-t', 'sc-n'].forEach((i) => $(i).addEventListener('input', calc));
  aplicar(); prog(); calc();
}

/* ---------- Caderno de Trade ---------- */
const LICOES = [
  { n: 'Lição 1', t: 'O alvo do scalper e a falha de 5 ticks', d: '18/12/2026',
    p: ['O <b>scalper</b> busca um lucrinho pequeno e rápido, várias vezes, como quem vende muitos bolos ganhando pouco em cada um. No Emini, o Brooks mostra que um <b>alvo de 4 ticks costuma exigir um movimento de 6 ticks</b>: a ordem de saída só costuma executar quando o preço <b>atravessa 1 tick além do alvo</b>, não quando só encosta nele.'],
    passos: ['<b>Signal bar</b> é a barra do sinal verde: “se passar daqui, eu entro”.', 'Você entra <b>1 tick além do sinal</b>.', 'O alvo fica <b>4 ticks além da entrada</b>.', 'A saída só costuma acontecer quando o preço atravessa <b>1 tick além do alvo</b>.'],
    aviso: ['Five-tick failure: o chute na trave', 'O rompimento anda <b>5 ticks além do sinal</b>, não faz o sexto tick, a barra fecha e a seguinte reverte. Quem comprou fica preso e a saída dele ajuda o contra-ataque. Muitas vezes vira <b>setup contra o rompimento</b>.'],
    wintit: 'A mesma escada, no WIN', win: [['128.030', 'Atravessa aqui e sai (1 tick além do alvo)'], ['128.025', 'Alvo: 4 ticks / 20 pontos. Se parar aqui e voltar, é a falha de 5 ticks'], ['128.005', 'Compra (entrada), 1 tick acima do sinal'], ['128.000', 'Máxima da barra de sinal']],
    winnota: 'Do sinal à saída são 30 pontos de movimento para lucrar 20 pontos.',
    frase: 'Não basta o preço encostar no seu alvo: ele precisa atravessar.' },
  { n: 'Lição 2', t: 'Follow-through: continuar empurrando o carro', d: '18/12/2026',
    p: ['Pense em empurrar um carro no tranco. O primeiro empurrão é o <b>breakout</b>. Se você parar, o carro perde força e pode voltar. O <b>follow-through</b> é continuar empurrando nas barras seguintes, até virar tendência.'],
    passos: ['<b>Entry bar</b>: a barra em que você coloca a mão no carro e entra.', '<b>Follow-through bar</b>, normalmente a seguinte, mostra se outros compradores (ou vendedores) entraram para empurrar junto.', 'Numa compra, o ideal é a barra seguinte fazer máxima mais alta e fechar perto da máxima. Barra fraca, que fecha de volta ou com pavio longo, é o carro andando meio metro e parando.'],
    aviso: ['A ligação com a Lição 1', 'A <b>falha de 5 ticks é um rompimento sem follow-through suficiente</b>. Um rompimento <b>com</b> follow-through deixa o trader mais tranquilo para segurar a posição.'],
    wintit: 'Follow-through no WIN', win: [['128.050', 'Máxima da barra seguinte, fecha perto da máxima'], ['128.005', 'Entry bar fecha forte'], ['128.000', 'Rompimento da máxima do sinal (a promessa)']],
    winnota: 'Rompimento forte + barra seguinte continuando = prova de que o movimento tem força.',
    frase: 'Breakout é a promessa, follow-through é a prova nas barras seguintes.' },
];
const TERMOS = [
  ['Tick', 'o menor passo do preço', 'A menor variação que o preço pode andar.', 'Um risquinho numa régua.', 'A régua anda de 5 em 5 pontos: 1 tick = 5 pontos = R$ 1,00 por contrato.'],
  ['Scalper', 'quem busca lucrinho rápido', 'Trader que busca lucro pequeno e rápido, repetindo a operação muitas vezes.', 'Vendedor que ganha pouco em cada bolo, mas vende muitos.', 'Alvo de 4 ticks = 20 pontos (R$ 4,00 brutos por contrato); pela Lição 1, exige cerca de 30 pontos de movimento desde o sinal.'],
  ['Signal bar', 'barra de sinal', 'A barra que arma a entrada: se o preço passar do extremo dela, a operação é acionada.', 'O sinal verde: “se passar daqui, eu entro”.', 'Máxima do sinal em 128.000 → compra em 128.005. Na venda vale a mínima.'],
  ['Bull flag', 'bandeira de alta', 'Pausa ou correção pequena dentro de uma subida, antes de tentar continuar.', 'Corredor que diminui o ritmo para respirar e acelera de novo.', 'O rompimento dessa pausa é o exemplo da Lição 1.'],
  ['Entry bar', 'barra de entrada', 'A barra em que a entrada acontece, quando o preço passa do extremo da signal bar.', 'O momento em que você coloca a mão no carro.', 'Rompe 128.000 e a barra de entrada fecha forte.'],
  ['Follow-through', 'continuação do movimento', 'Depois do movimento inicial, as barras seguintes estendendo esse movimento.', 'Continuar empurrando o carro depois do primeiro empurrão.', 'Rompe 128.000 e a barra seguinte faz máxima em 128.050 fechando perto dela.'],
  ['Follow-through bar', 'barra de confirmação', 'A barra que cria o follow-through depois da entry bar. Normalmente é a seguinte, às vezes uma ou duas depois.', 'O segundo empurrão, de outras pessoas empurrando junto.', 'Numa compra: máxima mais alta e fechamento perto da máxima. Fraca ou com pavio longo = empurrão sem força.'],
  ['False / failure', 'falso / falha', 'Rompimento ou movimento que não se sustenta e reverte.', 'O elevador que quase abre no seu andar e volta com você dentro.', 'Rompe o sinal, não continua e volta; quem entrou no rompimento ajuda o movimento contrário ao sair.'],
  ['Five-tick failure', 'falha de 5 ticks', 'O rompimento anda 5 ticks além da signal bar e reverte, a um tick de pagar o alvo de 4 ticks dos scalpers. Muitas vezes vira setup contra o rompimento.', 'O chute na trave.', 'Sobe até 128.025, não faz 128.030, fecha e a barra seguinte cai.'],
];
const CHECK = [
  ['Antes das 9h', 'Olhar o calendário (tem dado forte hoje? a que horas?) e montar o viés na Calculadora de indicadores.', 'Ex.: payroll às 10h30. ES e NQ subindo e dólar caindo dão viés comprador: é o ponto de partida, não uma ordem.'],
  ['9h–10h', 'Observar a abertura do WIN: posição em relação à VWAP e máxima/mínima inicial do dia.', 'Ex.: máxima inicial 131.320, mínima 130.860, WIN acima da VWAP (131.180). É essa faixa que o preço vai testar.'],
  ['Perto de dado importante', 'Evitar os primeiros minutos após CPI, payroll, PCE ou FOMC: spread maior, slippage e movimento falso são o normal.', 'Ex.: saiu o payroll e o preço deu um pico para os dois lados. Espere a primeira reação se acalmar antes de procurar gatilho.'],
  ['Entrada', 'Só com gatilho de preço no WIN e stop, alvo e risco definidos antes de clicar.', 'Ex.: o WIN rompe 131.000 e fecha acima. Entrada 131.005, stop 130.955, alvo 131.105 (veja o gráfico abaixo).'],
  ['Depois de entrar', 'Rompeu e não teve follow-through? Pode ser o chute na trave. Respeite o stop planejado.', 'Ex.: a barra seguinte fecha perto da máxima = segurou. Voltou para baixo de 131.000 sem continuação = chute na trave: stop.'],
];
/* Ilustrações (SVG com as cores do app) */
const candle = (x, y, o, h, l, c) => { const up = c >= o, top = y(Math.max(o, c)), bot = y(Math.min(o, c)); return `<line x1="${x}" x2="${x}" y1="${y(h)}" y2="${y(l)}" stroke="var(--ink)" stroke-width="1.6"/><rect x="${x - 7}" y="${top}" width="14" height="${Math.max(bot - top, 2)}" rx="2" fill="${up ? 'var(--accent)' : 'var(--dark)'}" stroke="var(--ink)" stroke-width="1.2"/>`; };
const mini = (cena) => {
  const f = (p, sy) => (v) => p - (v - 100) * sy;
  const y = (v) => 60 - (v - 100) * 1.2;
  const wrap = (c) => `<svg viewBox="0 0 120 72" role="img" aria-hidden="true">${c}</svg>`;
  const cds = (arr, x0) => arr.map((c, i) => candle(x0 + i * 16, y, ...c)).join('');
  if (cena === 0) return wrap(`<rect x="22" y="10" width="76" height="54" rx="8" fill="var(--solid)" stroke="var(--ink)" stroke-width="1.6"/><rect x="22" y="10" width="76" height="16" rx="8" fill="var(--dark)"/><rect x="22" y="20" width="76" height="6" fill="var(--dark)"/>${[0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((j) => `<circle cx="${34 + i * 13}" cy="${36 + j * 11}" r="2.6" fill="var(--line)"/>`).join('')).join('')}<circle cx="73" cy="47" r="6" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.4"/><text x="73" y="50" text-anchor="middle" font-size="8" font-weight="700" fill="var(--ink)">!</text>`);
  if (cena === 1) return wrap(`<line x1="8" x2="112" y1="${y(122)}" y2="${y(122)}" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="8" x2="112" y1="${y(104)}" y2="${y(104)}" stroke="var(--muted)" stroke-dasharray="3 3"/><path d="M8 ${y(112)} Q60 ${y(116)} 112 ${y(114)}" fill="none" stroke="var(--accent-ink)" stroke-width="2.4"/>${cds([[106, 112, 104, 110], [110, 122, 108, 118], [118, 122, 112, 114], [114, 120, 110, 117], [117, 121, 114, 119]], 20)}<text x="10" y="${y(122) - 3}" font-size="7" fill="var(--muted)">máx</text><text x="10" y="${y(104) + 9}" font-size="7" fill="var(--muted)">mín</text>`);
  if (cena === 2) return wrap(`${cds([[110, 114, 107, 112], [112, 114, 109, 110]], 16)}${candle(56, y, 110, 135, 90, 112)}${cds([[112, 118, 104, 106], [106, 112, 103, 111]], 78)}<circle cx="96" cy="14" r="9" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.4"/><path d="M96 9v5l3 2" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/>`);
  if (cena === 3) return wrap(`<line x1="6" x2="114" y1="${y(112)}" y2="${y(112)}" stroke="var(--ink)" stroke-dasharray="4 3"/><line x1="6" x2="114" y1="${y(104)}" y2="${y(104)}" stroke="var(--dark)" stroke-width="1.6"/><line x1="6" x2="114" y1="${y(128)}" y2="${y(128)}" stroke="var(--accent-ink)" stroke-width="1.6"/>${cds([[106, 111, 103, 108], [108, 112, 105, 107], [107, 123, 106, 121], [121, 127, 118, 126]], 28)}`);
  return wrap(`<line x1="6" x2="114" y1="${y(112)}" y2="${y(112)}" stroke="var(--ink)" stroke-dasharray="4 3"/>${cds([[106, 111, 103, 108], [108, 124, 106, 122]], 18)}${cds([[122, 130, 120, 128]], 50)}<text x="30" y="12" font-size="7" fill="var(--accent-ink)" font-weight="700">segura</text>${candle(82, y, 108, 126, 106, 109)}${candle(98, y, 109, 110, 98, 100)}<text x="76" y="12" font-size="7" fill="var(--muted)" font-weight="700">trave</text>`);
};
const graficoGatilho = () => {
  const y = (v) => 192 - (v - 130940) * 1.02;
  const L = (v, cor, txt, dash, dy = 3) => `<line x1="8" x2="236" y1="${y(v)}" y2="${y(v)}" stroke="${cor}" stroke-width="1.6"${dash ? ' stroke-dasharray="5 4"' : ''}/><text x="242" y="${y(v) + dy}" font-size="9.5" font-weight="700" fill="var(--ink)">${txt}</text>`;
  const cs = [[130980, 131000, 130960, 130990], [130990, 131002, 130965, 130975], [130975, 130998, 130970, 130995], [130995, 131000, 130985, 130990], [130992, 131030, 130990, 131025], [131025, 131060, 131020, 131055], [131055, 131075, 131045, 131070], [131070, 131110, 131065, 131105]];
  return `<svg viewBox="0 0 340 210" role="img" aria-label="Exemplo de gatilho: rompimento de 131.000 com entrada em 131.005, stop em 130.955 e alvo em 131.105">
    <rect x="8" y="${y(131000)}" width="228" height="${y(130955) - y(131000)}" fill="var(--dark)" opacity=".10"/><rect x="8" y="${y(131105)}" width="228" height="${y(131005) - y(131105)}" fill="var(--accent)" opacity=".22"/>
    ${L(131105, 'var(--accent-ink)', 'Alvo 131.105')}${L(131005, 'var(--accent-ink)', 'Entrada 131.005', true, -4)}${L(131000, 'var(--ink)', 'Rompimento 131.000', true, 10)}${L(130955, 'var(--dark)', 'Stop 130.955')}
    ${cs.map((c, i) => candle(26 + i * 27, y, ...c)).join('')}
    <circle cx="${26 + 4 * 27}" cy="${y(131005)}" r="5" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.6"/>
    <text x="${26 + 4 * 27 - 6}" y="${y(131030) - 8}" text-anchor="end" font-size="9" font-weight="700" fill="var(--ink)">① rompe e fecha acima</text>
    <text x="${26 + 5 * 27 + 4}" y="${y(131075) - 6}" font-size="9" font-weight="700" fill="var(--ink)">② follow-through</text></svg>`;
};
const graficoFalha = () => {
  const y = (v) => 118 - (v - 130950) * 1.3;
  return `<svg viewBox="0 0 340 130" role="img" aria-label="Exemplo de falha: o preço fura 131.000 com pavio e volta para baixo">
    <line x1="8" x2="236" y1="${y(131000)}" y2="${y(131000)}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="242" y="${y(131000) + 3}" font-size="9.5" font-weight="700" fill="var(--ink)">Nível 131.000</text>
    ${[[130975, 130995, 130965, 130990], [130990, 131000, 130975, 130980], [130980, 130998, 130972, 130994], [130994, 131020, 130985, 130992], [130990, 130992, 130960, 130965]].map((c, i) => candle(30 + i * 40, y, ...c)).join('')}
    <text x="${30 + 3 * 40}" y="${y(131020) - 6}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">① pavio acima, fecha abaixo</text>
    <text x="${30 + 4 * 40 + 14}" y="${y(130962) + 4}" font-size="9" font-weight="700" fill="var(--ink)">② volta: stop</text></svg>`;
};

function montarCaderno(raiz) {
  raiz.innerHTML = `
    <section class="card dark"><p class="label">Escolinha</p><h2 class="e-tit">Caderno de Trade</h2>
      <p class="e-txt">Estudos de Al Brooks para iniciantes: primeiro uma comparação do mundo real, depois a tradução para o WIN. Material de estudo, não recomendação de investimento.</p></section>
    ${LICOES.map((l) => `<section class="card"><p class="label">${l.n} · ${l.d}</p><h2 class="h">${l.t}</h2>
      ${l.p.map((x) => `<p class="e-txt2">${x}</p>`).join('')}
      <ol class="e-passos">${l.passos.map((x) => `<li>${x}</li>`).join('')}</ol>
      <p class="cdecisao" style="text-align:left"><b>${l.aviso[0]}</b><br><span style="font-weight:400">${l.aviso[1]}</span></p>
      <h3 class="e-sub">${l.wintit}</h3>
      <ul class="e-escada">${l.win.map((w) => `<li><code>${w[0]}</code><span>${w[1]}</span></li>`).join('')}</ul>
      <p class="label">${l.winnota}</p><p class="e-frase">${l.frase}</p></section>`).join('')}
    <section class="card"><h2 class="h">Calculadora do WIN</h2><p class="label">A escada da Lição 1 com os seus números. 1 tick = 5 pontos = R$ 1,00 por contrato.</p>
      <div class="seg" style="margin:10px 0"><label><input type="radio" name="k-dir" value="1" checked><span>Compra ▲</span></label><label><input type="radio" name="k-dir" value="-1"><span>Venda ▼</span></label></div>
      <div class="fields"><label class="field">Preço do sinal<input id="k-sinal" type="number" inputmode="numeric" step="5" value="128000"></label><label class="field">Alvo (ticks)<input id="k-alvo" type="number" inputmode="numeric" min="1" step="1" value="4"></label><label class="field">Contratos<input id="k-n" type="number" inputmode="numeric" min="1" step="1" value="1"></label></div>
      <p class="msg erro" id="k-erro" role="alert"></p><div id="k-res" class="e-res" aria-live="polite"></div>
      <p class="label">Conta bruta, de estudo: sem custos, sem slippage e sem garantia de execução. O tamanho do alvo precisa ser calibrado para o WIN, não copiado do Emini.</p></section>
    <section class="card"><h2 class="h">Glossário</h2><label class="field">Buscar termo<input id="g-busca" type="search" placeholder="tick, trave, carro…" autocomplete="off"></label><p class="label" id="g-cont" aria-live="polite" style="margin:8px 0"></p><div id="g-lista"></div></section>
    <section class="card"><h2 class="h">Checklist de decisão</h2><p class="label">A ordem importa: calendário, depois o vento, por último o gatilho no preço.</p>
      <ol class="e-check">${CHECK.map((c, i) => `<li><div class="e-cena">${mini(i)}</div><div><b>${i + 1}. ${c[0]}</b><p>${c[1]}</p><p class="e-ex"><span>Exemplo</span> ${c[2]}</p></div></li>`).join('')}</ol>
      <p class="label" style="margin-top:10px">O painel de correlações está na aba Calculadora de indicadores.</p></section>
    <section class="card"><h2 class="h">Gatilho na prática</h2><p class="label">Contexto comprador + rompimento confirmado no preço do WIN. Números de estudo, sem custos e sem garantia de execução.</p>
      <div class="e-graf">${graficoGatilho()}</div>
      <ul class="e-escada"><li><code>Gatilho</code><span>Fechamento acima de 131.000 e barra seguinte com continuação</span></li><li><code>Entrada</code><span>131.005, 1 tick acima do rompimento</span></li><li><code>Stop</code><span>130.955: 50 pontos = R$ 10,00 por contrato de risco</span></li><li><code>Alvo</code><span>131.105: 100 pontos = R$ 20,00 por contrato. Relação 2 : 1</span></li></ul>
      <h3 class="e-sub">Quando não é gatilho</h3><div class="e-graf">${graficoFalha()}</div>
      <p class="cdecisao" style="text-align:left"><b>Chute na trave</b><br><span style="font-weight:400">O preço fura 131.000 só com o pavio, fecha de volta abaixo e a barra seguinte cai. O viés comprador não salvou ninguém: quem comprou ali sai no stop. Quem esperou o fechamento e o follow-through ficou de fora.</span></p></section>
    </section>`;
  const $ = (id) => raiz.querySelector('#' + id);
  const calc = () => {
    const d = +raiz.querySelector('input[name=k-dir]:checked').value, sinal = Number($('k-sinal').value), tk = parseInt($('k-alvo').value, 10), n = parseInt($('k-n').value, 10);
    const erro = !(sinal > 0) ? 'Informe um preço do sinal maior que zero.' : !(tk >= 1) ? 'O alvo precisa ter ao menos 1 tick.' : !(n >= 1) ? 'Informe ao menos 1 contrato.' : '';
    $('k-erro').textContent = erro; if (erro) { $('k-res').innerHTML = ''; return; }
    const ent = sinal + d * 5, alvo = ent + d * tk * 5, atr = alvo + d * 5, luc = tk;
    const linha = (k, v) => `<div><span>${k}</span><b class="num">${v}</b></div>`;
    $('k-res').innerHTML = linha('Entrada (1 tick além do sinal)', pts(ent)) + linha('Alvo', pts(alvo)) + linha('Precisa atravessar até', pts(atr)) + linha('Movimento desde o sinal', (tk + 2) + ' ticks · ' + pts((tk + 2) * 5) + ' pts') + linha('Lucro bruto por contrato', brl(luc)) + linha('Lucro bruto total', brl(luc * n)) + linha('Nível da falha de 5 ticks', pts(sinal + d * 25));
  };
  raiz.querySelectorAll('#k-sinal,#k-alvo,#k-n,input[name=k-dir]').forEach((i) => i.addEventListener('input', calc));
  const gl = $('g-lista');
  gl.innerHTML = TERMOS.map((t) => `<article class="cind e-termo" data-q="${esc(norm(t.join(' ')))}"><b>${t[0]}</b> <small>${t[1]}</small><p class="e-txt2">${t[2]}</p><p class="e-lembrar"><b>No mundo real</b> ${t[3]}</p><p class="e-lembrar"><b>No WIN</b> ${t[4]}</p></article>`).join('');
  const filtra = () => { const q = norm($('g-busca').value.trim()); let n = 0; gl.querySelectorAll('.e-termo').forEach((e) => { const ok = !q || e.dataset.q.includes(q); e.hidden = !ok; if (ok) n++; }); $('g-cont').textContent = n + ' de ' + TERMOS.length + ' termos'; };
  $('g-busca').addEventListener('input', filtra); filtra(); calc();
}

/* ---------- Rotina das 9h às 9h15 ---------- */
function montarRotina(raiz) {
  const CEN = [
    ['Cenário 1 · Compra forte', 'buy', 'Dinheiro entrando.', ['WIN acima da abertura e fazendo topo', 'WDO abaixo da abertura e fazendo fundo', 'DI abaixo do ajuste de ontem'], 'Se o WIN corrigir e voltar a subir, é compra a favor do fluxo. Não vende contra isso.'],
    ['Cenário 2 · Venda forte', 'sell', 'Dinheiro saindo.', ['WIN abaixo da abertura', 'WDO acima da abertura', 'DI acima do ajuste'], 'Se o WIN subir um pouco, é só repique para vender de novo. Não compra achando que está barato.'],
  ];
  raiz.innerHTML = `
    <section class="card dark"><p class="label">Escolinha</p><h2 class="e-tit">Rotina das 9h às 9h15</h2>
      <p class="e-txt">Três gráficos, uma pergunta para cada um: <b>está acima ou abaixo da abertura?</b> Não importa o número exato, só a direção.</p></section>
    <section class="card"><h2 class="h">Passo a passo</h2>
      <ol class="e-passos e-bloco"><li><b>Abra os 3 gráficos no 5 minutos</b> WIN1!, WDO1! e DI1F2029 (confira na plataforma qual é o contrato de DI vigente).</li><li><b>Responda só isto, para cada um</b> Está acima ou abaixo da abertura? (No DI, compare com o ajuste de ontem.)</li><li><b>Junte as três respostas</b> Elas dizem se há fluxo a favor, contra ou se há divergência.</li></ol>
      <div class="e-res" style="margin-top:12px"><div><span>WIN1!</span><b>índice</b></div><div><span>WDO1!</span><b>dólar</b></div><div><span>DI1F2029</span><b>juros</b></div></div></section>
    <section class="card"><h2 class="h">Como ler</h2>
      ${CEN.map((c) => `<div class="cdecisao ${c[1]}" style="text-align:left;margin-bottom:12px"><b>${c[0]}</b> · ${c[2]}<ul class="e-lista-s">${c[3].map((x) => `<li>${x}</li>`).join('')}</ul><span style="font-weight:400">${c[4]}</span></div>`).join('')}
      <div class="cdecisao" style="text-align:left"><b>Cenário 3 · Divergência (o mais importante)</b>
        <ul class="e-lista-s"><li>WIN subindo</li><li>Mas WDO também subindo</li><li>E DI também subindo</li></ul>
        <span style="font-weight:400">Aí você não compra. O WIN está subindo sozinho, sem ajuda do dólar e dos juros. Geralmente ele devolve tudo depois das 10h.<br><br>O contrário também vale: WIN caindo, mas WDO caindo e DI caindo. Não vende no fundo: a queda está sem força.</span></div></section>
    <section class="card"><h2 class="h">Exemplos reais de leitura às 9h10</h2>
      <h3 class="e-sub">Exemplo A</h3><div class="e-res"><div><span>WIN</span><b class="num">+800 pontos</b></div><div><span>WDO</span><b class="num">+25 pontos</b></div><div><span>DI29</span><b class="num">+0,04%</b></div></div>
      <p class="e-lembrar"><b>Leitura</b> WIN positivo, mas dólar e juros contra. Isso não é alta saudável. É armadilha para comprador atrasado.</p>
      <h3 class="e-sub">Exemplo B</h3><div class="e-res"><div><span>WIN</span><b class="num">+800 pontos</b></div><div><span>WDO</span><b class="num">−20 pontos</b></div><div><span>DI29</span><b class="num">−0,05%</b></div></div>
      <p class="e-lembrar"><b>Leitura</b> Os três alinhados para compra. Aí sim, procure entrada comprada na correção.</p></section>
    <section class="card"><h2 class="h">Teste a sua leitura</h2><p class="label">Marque o que cada gráfico mostra agora e a operação que você pensa em fazer.</p>
      <div class="seg" style="margin:10px 0"><label><input type="radio" name="r-op" value="1" checked><span>Quero comprar</span></label><label><input type="radio" name="r-op" value="-1"><span>Quero vender</span></label></div>
      ${[['r-win', 'WIN', 'acima da abertura', 'abaixo da abertura'], ['r-wdo', 'WDO (dólar)', 'acima da abertura', 'abaixo da abertura'], ['r-di', 'DI (juros)', 'acima do ajuste', 'abaixo do ajuste']].map((g) => `<div class="cind"><b>${g[1]}</b><div class="cseg" style="grid-template-columns:1fr 1fr" role="group" aria-label="${g[1]}"><button type="button" data-g="${g[0]}" data-v="1" aria-pressed="false">${g[2]}</button><button type="button" data-g="${g[0]}" data-v="-1" aria-pressed="false">${g[3]}</button></div></div>`).join('')}
      <p class="cdecisao" id="r-out" aria-live="polite" style="margin-top:12px">Marque os três gráficos.</p></section>`;
  const est = { 'r-win': 0, 'r-wdo': 0, 'r-di': 0 }, out = raiz.querySelector('#r-out');
  const avalia = () => {
    const op = +raiz.querySelector('input[name=r-op]:checked').value;
    if (!est['r-win'] || !est['r-wdo'] || !est['r-di']) { out.className = 'cdecisao'; out.textContent = 'Marque os três gráficos.'; return; }
    /* a favor da compra: WIN acima, WDO abaixo, DI abaixo */
    const favor = [est['r-win'], -est['r-wdo'], -est['r-di']].map((v) => v * op);
    const contra = favor.filter((v) => v < 0).length;
    const div = est['r-win'] === est['r-wdo'] && est['r-win'] === est['r-di'];
    let cls = 'cdecisao', txt;
    if (div) txt = est['r-win'] > 0 ? 'Divergência: o WIN sobe sozinho, sem ajuda do dólar e dos juros. Não compra. Geralmente ele devolve tudo depois das 10h.' : 'Divergência: o WIN cai, mas dólar e juros também caem. Não vende no fundo: a queda está sem força.';
    else if (contra >= 2) txt = contra + ' dos 3 estão contra a sua operação. Não entra. Espera.';
    else if (contra === 0) { cls += op > 0 ? ' buy' : ' sell'; txt = 'Os três alinhados a favor. Procure entrada ' + (op > 0 ? 'comprada na correção' : 'vendida no repique') + ', a favor do fluxo.'; }
    else txt = 'Só 1 dos 3 está contra. Pode procurar a entrada, com cautela e gatilho no preço.';
    out.className = cls; out.textContent = txt;
  };
  raiz.addEventListener('click', (e) => { const b = e.target.closest('button[data-g]'); if (!b) return; est[b.dataset.g] = +b.dataset.v; raiz.querySelectorAll(`button[data-g="${b.dataset.g}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); avalia(); });
  raiz.querySelectorAll('input[name=r-op]').forEach((i) => i.addEventListener('change', avalia));
}

function montarEscadinha(raiz) {
  /* cena: dir=1 alta (compra no pullback) | dir=-1 baixa (venda no repique) */
  const cena = (dir) => {
    const base = [[10, 185], [45, 160], [75, 152], [100, 120], [140, 112], [165, 90], [195, 72], [225, 80], [260, 45], [305, 28]];
    const bx = base.map((p) => [14 + (p[0] - 10) * 0.84, p[1]]);
    const Y = (y) => (dir > 0 ? y : 210 - y);
    const ruido = (i) => (((i * 37 + 11) % 13) / 13 - 0.5);
    const N = 29, vel = [];
    let ant = bx[0][1];
    for (let i = 0; i < N; i++) {
      const x = 14 + i * 8.7;
      let k = 0; while (k < bx.length - 2 && x > bx[k + 1][0]) k++;
      const t = Math.min(1, Math.max(0, (x - bx[k][0]) / (bx[k + 1][0] - bx[k][0])));
      const alvo = bx[k][1] + (bx[k + 1][1] - bx[k][1]) * t + ruido(i) * 9;
      const o = ant, c = alvo;
      const h = Math.min(o, c) - (2 + Math.abs(ruido(i + 5)) * 7), l = Math.max(o, c) + (2 + Math.abs(ruido(i + 9)) * 7);
      vel.push([x, o, h, l, c]); ant = c;
    }
    const vela = (v) => { const [x, o, h, l, c] = v.map((n, j) => (j ? Y(n) : n)); const sobe = c < o, topo = Math.min(o, c), alt = Math.max(Math.abs(c - o), 2.5);
      return `<line x1="${x}" x2="${x}" y1="${h}" y2="${l}" stroke="var(--ink)" stroke-width="1.2"/><rect x="${x - 3}" y="${topo}" width="6" height="${alt}" rx="1" fill="${sobe ? 'var(--accent)' : 'var(--dark)'}" stroke="var(--ink)" stroke-width="1"/>`; };
    const niv = [[72, 1, '#2f7d0b'], [112, 2, '#7a4fd0'], [152, 3, '#d9822b']];
    const nome = dir > 0 ? 'Compra' : 'Venda';
    const toques = [[195, 72, 'pullback'], [140, 112, 'pullback'], [75, 152, 'pullback']].map((t) => [14 + (t[0] - 10) * 0.84, t[1]]);
    const tx = dir > 0 ? 'Pullback' : 'Repique';
    return `<svg viewBox="0 0 340 214" role="img" aria-label="${dir > 0 ? 'Tendência de alta em velas com três compras escalonadas nos pullbacks' : 'Tendência de baixa em velas com três vendas escalonadas nos repiques'}" style="width:100%;height:auto;display:block">
      ${niv.map((n) => `<line x1="8" x2="266" y1="${Y(n[0])}" y2="${Y(n[0])}" stroke="${n[2]}" stroke-width="1.6" stroke-dasharray="6 4"/><text x="270" y="${Y(n[0]) - 1}" font-size="11" font-weight="700" fill="${n[2]}">${nome} ${n[1]}</text><text x="270" y="${Y(n[0]) + 11}" font-size="9.5" fill="var(--muted)">alvo ${dir > 0 ? '+' : '−'}100</text>`).join('')}
      ${vel.map(vela).join('')}
      ${toques.map((t) => `<circle cx="${t[0]}" cy="${Y(t[1])}" r="9" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 2"/>`).join('')}
      <text x="${toques[0][0] - 12}" y="${Y(toques[0][1]) + (dir > 0 ? -14 : 22)}" font-size="10" font-weight="700" fill="var(--ink)" text-anchor="middle">${tx}</text>
      <text x="12" y="${dir > 0 ? 14 : 208}" font-size="11" font-weight="700" fill="var(--ink)">${dir > 0 ? 'Alta: compra no recuo' : 'Baixa: venda na subidinha'}</text>
    </svg>`;
  };
  raiz.innerHTML = `
    <section class="card dark"><p class="label">Escolinha</p><h2 class="e-tit">Escadinha de ordens no WIN</h2>
      <p class="e-txt">Identificou a tendência? <b>Você não persegue o preço.</b> Arma a escadinha e espera ele vir até você: 3 ordens escalonadas, cada uma buscando só 100 pontos, sempre a favor da tendência.</p></section>
    <section class="card"><h2 class="h">1 · O trio decide o lado</h2>
      <p class="e-txt2">O WIN sozinho engana. Antes de armar, confirme com o <b>dólar (WDO)</b> e os <b>juros (DI)</b>: quando os dois recuam, o dinheiro está entrando na bolsa.</p>
      <div class="cdecisao buy" style="text-align:left;margin-top:10px"><b>Alta → compra no pullback</b><br><span style="font-weight:400">WIN ↑ · WDO ↓ · DI ↓</span></div>
      <div class="cdecisao sell" style="text-align:left;margin-top:8px"><b>Baixa → venda no repique</b><br><span style="font-weight:400">WIN ↓ · WDO ↑ · DI ↑</span></div>
      <p class="e-lembrar"><b>Sem os três alinhados, não há escadinha.</b> É a leitura da aba "Rotina 9h–9h15". O trio é um filtro de fluxo, não um sinal completo.</p></section>
    <section class="card"><h2 class="h">2 · Tendência de alta: compra no pullback</h2>${cena(1)}
      <ul class="e-lista-s"><li><b>Compra 1, 2 e 3</b> escalonadas para baixo, 100 a 150 pontos uma da outra.</li><li>Cada uma com <b>OCO de +100 pontos</b> (alvo).</li><li>Pullback = o recuo contra a subida. É ali que você compra, não no topo.</li></ul></section>
    <section class="card"><h2 class="h">3 · Tendência de baixa: venda no repique</h2>${cena(-1)}
      <ul class="e-lista-s"><li><b>Venda 1, 2 e 3</b> escalonadas para cima, 100 a 150 pontos uma da outra.</li><li>Cada uma com <b>OCO de −100 pontos</b> (alvo).</li><li>Repique = a subidinha contra a queda. É ali que você vende, não no fundo.</li></ul></section>
    <section class="card"><h2 class="h">4 · Bateu 100, saiu. Trio alinhado? Repete.</h2>
      <p class="e-txt2">Não é uma ordem grande buscando 500 pontos. São <b>várias ordens pequenas buscando 100</b>, uma atrás da outra, sempre a favor da tendência. Se continua válida, monte de novo as 3 ordens.</p>
      <ol class="e-passos e-bloco" style="margin-top:10px"><li><b>Identifique</b> o trio alinhado.</li><li><b>Arme</b> as 3 ordens escalonadas com OCO de 100.</li><li><b>Alvo atingido</b> a ordem sai sozinha.</li><li><b>Trio ainda alinhado?</b> Repete. Se virou, vá para a regra de cancelar.</li></ol></section>
    <section class="card"><h2 class="h">5 · Quando cancelar tudo</h2>
      <div class="cdecisao sell" style="text-align:left"><b>Se o trio virar, cancele as ordens que não pegaram.</b><br><span style="font-weight:400">Exemplo: você está vendido no repique e o WDO começa a cair forte, com o DI caindo junto. Já não é baixa. Não insiste.</span></div>
      <p class="e-lembrar"><b>Atenção</b> Neste modo (OCO de 100, sem stop) a perda não tem limite definido: quem decide sair é a leitura do trio. Por isso o tamanho do lote e a regra de cancelar são a sua gestão. Material de estudo, não recomendação.</p></section>
    <section class="card"><h2 class="h">Simulador da escadinha</h2><p class="label">Calcule os níveis e o que cada alvo paga.</p>
      <div class="seg" style="margin:10px 0"><label><input type="radio" name="s-dir" value="1" checked><span>Alta (compra)</span></label><label><input type="radio" name="s-dir" value="-1"><span>Baixa (venda)</span></label></div>
      <div class="fields"><div class="field"><label for="s-p">Preço da ordem 1</label><input id="s-p" type="number" inputmode="numeric" value="131000" step="5"></div>
        <div class="field"><label for="s-e">Espaço (100–150 pts)</label><input id="s-e" type="number" inputmode="numeric" value="125" step="5" min="100" max="150"></div>
        <div class="field"><label for="s-c">Contratos</label><input id="s-c" type="number" inputmode="numeric" value="1" min="1"></div></div>
      <div id="s-out" style="margin-top:12px" aria-live="polite"></div></section>
    <section class="card"><h2 class="h">Teste: mantém ou cancela?</h2><p class="label">Escolha a tendência que você operava e o que cada gráfico faz agora.</p>
      <div class="seg" style="margin:10px 0"><label><input type="radio" name="t-op" value="1" checked><span>Eu estava em alta</span></label><label><input type="radio" name="t-op" value="-1"><span>Eu estava em baixa</span></label></div>
      ${[['t-win', 'WIN'], ['t-wdo', 'WDO (dólar)'], ['t-di', 'DI (juros)']].map((g) => `<div class="cind"><b>${g[1]}</b><div class="cseg" style="grid-template-columns:1fr 1fr" role="group" aria-label="${g[1]}"><button type="button" data-t="${g[0]}" data-v="1" aria-pressed="false">subindo</button><button type="button" data-t="${g[0]}" data-v="-1" aria-pressed="false">caindo</button></div></div>`).join('')}
      <p class="cdecisao" id="t-out" aria-live="polite" style="margin-top:12px">Marque os três gráficos.</p></section>`;

  const so = raiz.querySelector('#s-out');
  const sim = () => {
    const dir = +raiz.querySelector('input[name=s-dir]:checked').value;
    const p = +raiz.querySelector('#s-p').value, e = Math.min(150, Math.max(100, +raiz.querySelector('#s-e').value || 100)), c = Math.max(1, Math.floor(+raiz.querySelector('#s-c').value || 1));
    if (!p) { so.innerHTML = ''; return; }
    const por = 100 * 0.2 * c, custo = 0.5 * c;
    const l = [0, 1, 2].map((i) => { const ent = p - dir * e * i; return `<tr><td><b>${dir > 0 ? 'Compra' : 'Venda'} ${i + 1}</b></td><td class="num">${pts(ent)}</td><td class="num">${pts(ent + dir * 100)}</td><td class="num">${brl(por - custo)}</td></tr>`; }).join('');
    so.innerHTML = `<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.85rem"><thead><tr style="text-align:left"><th>Ordem</th><th>Entrada</th><th>Alvo (OCO)</th><th>Líquido*</th></tr></thead><tbody>${l}</tbody></table></div>
      <p class="e-lembrar"><b>Se as 3 pegarem o alvo</b> ${brl(3 * (por - custo))} · exposição: ${3 * c} contrato${3 * c > 1 ? 's' : ''} abertos ao mesmo tempo.<br><small>* 100 pts × R$ 0,20 × contratos, menos R$ 0,50 por contrato de custo.</small></p>`;
  };
  raiz.querySelectorAll('#s-p,#s-e,#s-c,input[name=s-dir]').forEach((i) => i.addEventListener('input', sim));
  sim();

  const est = { 't-win': 0, 't-wdo': 0, 't-di': 0 }, to = raiz.querySelector('#t-out');
  const av = () => {
    if (!est['t-win'] || !est['t-wdo'] || !est['t-di']) { to.className = 'cdecisao'; to.textContent = 'Marque os três gráficos.'; return; }
    const op = +raiz.querySelector('input[name=t-op]:checked').value;
    const ok = [est['t-win'], -est['t-wdo'], -est['t-di']].map((v) => v * op);
    const contra = ok.filter((v) => v < 0).length;
    if (contra === 0) { to.className = 'cdecisao ' + (op > 0 ? 'buy' : 'sell'); to.textContent = 'Trio alinhado. Mantém as ordens e, quando bater 100, repete a escadinha.'; }
    else if (contra === 1) { to.className = 'cdecisao'; to.textContent = 'Só 1 contra: alerta. Não arme novas ordens até o trio realinhar e fique atento às que já estão no mercado.'; }
    else { to.className = 'cdecisao'; to.textContent = 'O trio virou. Cancela as ordens que não pegaram. Não insiste.'; }
  };
  raiz.addEventListener('click', (ev) => { const b = ev.target.closest('button[data-t]'); if (!b) return; est[b.dataset.t] = +b.dataset.v; raiz.querySelectorAll(`button[data-t="${b.dataset.t}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); av(); });
  raiz.querySelectorAll('input[name=t-op]').forEach((i) => i.addEventListener('change', av));
}

function montarBancos(raiz) {
  const N = 5, fotos = Array.from({ length: N }, (_, i) => `escolinha/img/bancos-${i + 1}.jpg`);
  raiz.innerHTML = `
    <section class="card e-car" aria-roledescription="carrossel" aria-label="Como os bancos criam dinheiro, em quadrinhos">
      <div class="e-car-top"><b>Como os bancos criam dinheiro</b><span class="num" id="b-cont" aria-live="polite">1 / ${N}</span></div>
      <div class="e-car-faixa" id="b-faixa" tabindex="0" aria-label="Quadrinhos">
        ${fotos.map((f, i) => `<figure class="e-car-item" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${N}"><img src="${f}" alt="Quadrinho ${i + 1} de ${N}: como os bancos criam dinheiro" loading="${i ? 'lazy' : 'eager'}" decoding="async"></figure>`).join('')}
      </div>
      <div class="e-car-nav">
        <button type="button" class="esub-seta" id="b-ant" aria-label="Quadrinho anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="e-car-pts" id="b-pts" role="group" aria-label="Ir para o quadrinho">${fotos.map((_, i) => `<button type="button" data-i="${i}" aria-label="Quadrinho ${i + 1}" aria-pressed="${i === 0}"></button>`).join('')}</div>
        <button type="button" class="esub-seta" id="b-prox" aria-label="Próximo quadrinho"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
    </section>
    <dialog id="b-zoom" class="e-zoom" aria-label="Quadrinho ampliado"><img id="b-zoom-img" alt=""><button type="button" class="ghost" id="b-zoom-x">Fechar</button></dialog>`;
  const faixa = raiz.querySelector('#b-faixa'), cont = raiz.querySelector('#b-cont'), pts = raiz.querySelectorAll('#b-pts button');
  const atual = () => Math.max(0, Math.min(N - 1, Math.round(faixa.scrollLeft / faixa.clientWidth)));
  const ir = (i) => faixa.scrollTo({ left: Math.max(0, Math.min(N - 1, i)) * faixa.clientWidth, behavior: 'smooth' });
  const marca = () => { const i = atual(); cont.textContent = (i + 1) + ' / ' + N; pts.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); raiz.querySelector('#b-ant').disabled = i === 0; raiz.querySelector('#b-prox').disabled = i === N - 1; };
  faixa.addEventListener('scroll', () => { clearTimeout(faixa.__t); faixa.__t = setTimeout(marca, 40); }, { passive: true });
  raiz.querySelector('#b-ant').addEventListener('click', () => ir(atual() - 1));
  raiz.querySelector('#b-prox').addEventListener('click', () => ir(atual() + 1));
  pts.forEach((b) => b.addEventListener('click', () => ir(+b.dataset.i)));
  faixa.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); ir(atual() + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); ir(atual() - 1); } });
  window.addEventListener('resize', () => { faixa.scrollLeft = atual() * faixa.clientWidth; });
  const z = raiz.querySelector('#b-zoom'), zi = raiz.querySelector('#b-zoom-img');
  faixa.addEventListener('click', (e) => { const im = e.target.closest('img'); if (!im) return; zi.src = im.src; zi.alt = im.alt; z.showModal(); });
  raiz.querySelector('#b-zoom-x').addEventListener('click', () => z.close());
  z.addEventListener('click', (e) => { if (e.target === z) z.close(); });
  marca();
}
