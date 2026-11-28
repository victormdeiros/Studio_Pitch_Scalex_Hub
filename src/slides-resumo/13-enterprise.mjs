// Slide 7 do pitch: frente enterprise — centralização, integração e flexibilidade operacional.
const nodes=[
  // [ícone, texto, centro x, centro y] no palco do diagrama (700 × 360)
  ['i-database','Processos comerciais centralizados',350,34],
  ['i-users','Pessoas integradas na operação',586,132],
  ['i-message','Atendimento externo automatizado',520,316],
  ['i-bot','Suporte interno automatizado',180,316],
  ['i-layers','Ferramentas e dados unificados',114,132]
];

export default {
  id:'resumo-enterprise',
  title:'Enterprise: tecnologia integrada para transformar grandes operações.',
  theme:'dark',
  number:'07',
  notes:[
    'TEMPO ALVO: 20 segundos',
    [
      'Empresas com +300 usuários',
      'Comercial, pessoas e dados integrados',
      'Atendimento e suporte interno automatizados',
      'Híbrido (pessoas + IA) ou 100% IA',
      'Economia financeira · dados centralizados · mais adesão',
      'Não é ferramenta: é operação transformada'
    ]
  ],
  html:`
    <div class="bte">
      <header class="bt-head">
        <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-building"></use></svg>Frente 2 · Enterprise · organizações com +300 usuários</p>
        <h2 class="bt-title rv" style="--d:1">Tecnologia integrada para <span class="grad-text">transformar grandes operações.</span></h2>
      </header>

      <div class="bte-map">
        <svg class="bte-wires" viewBox="0 0 700 360" aria-hidden="true">
          <ellipse cx="350" cy="186" rx="236" ry="140"/>
          ${nodes.map(([, , x, y])=>`<path d="M350 186L${x} ${y}"/>`).join('')}
        </svg>
        <div class="bte-core rv-soft" style="--d:2" aria-hidden="true">
          <span class="bte-halo"></span>
          <img src="assets/brand/simbolo-colorido-1024.png" alt="">
        </div>
        <span class="bte-core-label rv" style="--d:3">Um único ecossistema</span>
        ${nodes.map(([ico,label,x,y],i)=>`<span class="bte-node rv" style="--d:${3+i};left:${x}px;top:${y}px"><i><svg class="ico" aria-hidden="true"><use href="#${ico}"></use></svg></i>${label}</span>`).join('\n        ')}
      </div>

      <aside class="bte-modes">
        <p class="bte-modes-k rv" style="--d:4">Flexibilidade operacional</p>
        <article class="bte-mode hy rv" style="--d:5">
          <div class="bte-pair" aria-hidden="true">
            <span><svg class="ico"><use href="#i-user"></use></svg></span>
            <em>+</em>
            <span class="ai"><svg class="ico"><use href="#i-bot"></use></svg></span>
          </div>
          <div><b>Modelo híbrido</b><p>Pessoas e IA no mesmo atendimento e na mesma assistência.</p></div>
        </article>
        <article class="bte-mode ai rv" style="--d:6">
          <div class="bte-pair" aria-hidden="true">
            <span class="ai"><svg class="ico"><use href="#i-bot"></use></svg></span>
            <em>100%</em>
          </div>
          <div><b>Integralmente por IA</b><p>Atendimento e assistência automatizados, quando adequado à operação.</p></div>
        </article>
        <div class="bte-gains">
          <span class="rv" style="--d:7"><svg class="ico" aria-hidden="true"><use href="#i-banknote"></use></svg>Economia financeira</span>
          <span class="rv" style="--d:7"><svg class="ico" aria-hidden="true"><use href="#i-database"></use></svg>Centralidade dos dados</span>
          <span class="wide rv" style="--d:8"><svg class="ico" aria-hidden="true"><use href="#i-users"></use></svg>Maior adesão dos usuários<em>plataforma hiperpersonalizada</em></span>
        </div>
      </aside>

      <p class="bt-takeaway rv" style="--d:8">Não fornecemos apenas ferramentas de IA. <span>Transformamos operações corporativas.</span></p>
    </div>`
};
