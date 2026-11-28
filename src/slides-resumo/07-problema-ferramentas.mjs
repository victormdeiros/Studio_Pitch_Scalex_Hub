// Slide 2 do pitch: a dor que vivemos — ferramentas descentralizadas e automação convencional, lado a lado.
// Ferramentas soltas: [ícone, nome, exemplos, x, y, largura, rotação, selo, selo embaixo]
const tools=[
  ['i-database','CRM','Pipedrive · HubSpot',14,16,150,-2.4,'dado duplicado'],
  ['i-workflow','Automação','Make · Zapier',198,8,150,2.1,'integração manual'],
  ['i-chart','Dashboards','Power BI · Databox',384,22,150,-1.6,'planilha no meio',true],
  ['i-message','Omnichannel','Zenvia · Kommo',22,128,150,2.4,'login separado'],
  ['i-bot','Agentes de IA','Chatbase · Blip',392,132,150,1.9],
  ['i-search','Prospecção','Apollo · Lusha',12,240,150,-2.2],
  ['i-layout','Páginas','Wix · WordPress',200,252,150,2.6],
  ['i-target','Tracking','timtim.app',388,236,150,-2.8]
];
// Automação convencional: [classe, ícone, nome, legenda, x, y]
const nodes=[
  ['trigger','i-arrow','Entrada','trigger',14,30],
  ['','i-users','Lead','origem',14,120],
  ['bad','i-code','API','dependência',14,210],
  ['data','i-database','CRM','dados',206,10],
  ['logic','i-route','Roteador','condição',206,90],
  ['','i-cloud','Webhook','integração',206,170],
  ['ai','i-bot','IA','prompt',206,250],
  ['channel','i-message','WhatsApp','canal',400,40],
  ['','i-repeat','Follow-up','agenda',400,130],
  ['','i-file','Planilha','relatório',400,220]
];
const wires=[
  'M154 54C180 54 180 34 206 34','M154 54C180 54 180 114 206 114',
  'M154 144C180 144 180 114 206 114','M154 144C180 144 180 194 206 194',
  'M154 234C180 234 180 194 206 194','M154 234C180 234 180 274 206 274',
  'M346 34C373 34 373 64 400 64','M346 114C373 114 373 64 400 64',
  'M346 114C373 114 373 154 400 154','M346 274C373 274 373 244 400 244'
];

export default {
  id:'resumo-problema-ferramentas',
  title:'Sentimos essa dor na pele.',
  theme:'dark',
  number:'02',
  notes:[
    'TEMPO ALVO: 30 segundos',
    [
      'Nascemos implantando IA nos clientes',
      'Sentimos a dor na pele',
      'Dez ferramentas soltas: login, assinatura e dado em cada uma',
      'Automação convencional: montar, integrar e manter fluxo a fluxo',
      'Um fluxo quebra a cada mudança · tudo de novo a cada cliente',
      'Resultado: perda de tempo e dinheiro'
    ],
    'Origem: a ScaleX nasceu como operação de serviço, implantando IA nos clientes (agência Hub ConverseIA, 2024–2025). A plataforma nasceu dessa dor.',
    'As ferramentas citadas são exemplos de categorias usadas no mercado; não são concorrentes diretos nem indicam avaliação de qualidade.'
  ],
  html:`
    <div class="rpt bt2">
      <header class="rpt-head">
        <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-target"></use></svg>Onde tudo começou · o problema</p>
        <h2 class="rpt-title rv" style="--d:1">Sentimos essa dor <span class="grad-text">na pele.</span></h2>
      </header>

      <blockquote class="bt2-quote rv" style="--d:2">
        <p>“Implantávamos IA para clientes costurando dez ferramentas e fluxos que quebravam a cada mudança.”</p>
        <cite>Victor Medeiros · fundador</cite>
      </blockquote>

      <section class="bt2-board left rv" style="--d:3">
        <div class="rpt-bar">
          <span class="rpt-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="rpt-btitle">Ferramentas descentralizadas</span>
          <span class="rpt-stats"><b>10</b> logins <span>·</span> <b>10</b> assinaturas</span>
        </div>
        <div class="bt2-canvas">
          <span class="rpt-ten" aria-hidden="true">10</span>
          <svg class="rpt-tangle" viewBox="0 0 560 322" aria-hidden="true">
            <g class="rpt-wires">
              <path style="--i:0" d="M164 40C190 58 206 52 234 46"/>
              <path style="--i:1" d="M348 36C372 52 388 50 404 56"/>
              <path style="--i:2" d="M90 64C110 96 120 112 120 128"/>
              <path style="--i:3" d="M300 60C296 100 286 128 280 150"/>
              <path style="--i:4" d="M172 156C210 150 236 152 250 152"/>
              <path style="--i:5" d="M466 76C470 100 468 116 466 132"/>
              <path style="--i:6" d="M100 178C96 206 92 222 88 240"/>
              <path style="--i:7" d="M162 268C180 272 192 274 200 274"/>
              <path style="--i:8" d="M350 274C366 268 378 262 388 258"/>
              <path style="--i:9" d="M460 180C462 204 462 220 462 236"/>
            </g>
            <g class="rpt-broken">
              <path d="M310 152L392 150"/>
              <path d="M276 172L272 248"/>
            </g>
            <g class="rpt-cross">
              <path d="m346 146 9 9m0-9-9 9"/>
              <path d="m270 206 9 9m0-9-9 9"/>
            </g>
          </svg>
          <span class="rpt-dot" style="offset-path:path('M164 40C190 58 206 52 234 46');animation-duration:5s"></span>
          <span class="rpt-dot alt" style="offset-path:path('M172 156C210 150 236 152 250 152');animation-duration:6s;animation-delay:1.6s"></span>
          ${tools.map(([ico,name,ex,x,y,w,rot,flag,low],i)=>`<div class="rpt-chip rv" style="--d:${3+(i%5)};left:${x}px;top:${y}px;width:${w}px"><div class="rpt-chip-in" style="--rot:${rot}deg">${flag?`<span class="rpt-flag${low?' low':''}">${flag}</span>`:''}<h3><svg class="ico" aria-hidden="true"><use href="#${ico}"></use></svg>${name}</h3><p>${ex}</p></div></div>`).join('\n          ')}
          <div class="rpt-knot rv" style="--d:7;left:282px;top:160px" aria-hidden="true"><i></i>dados espalhados</div>
        </div>
      </section>

      <section class="bt2-board right rv" style="--d:4">
        <div class="rpt-bar">
          <span class="rpt-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="rpt-btitle">Automação convencional</span>
          <span class="rpt-stats"><b>montar</b> <span>·</span> <b>integrar</b> <span>·</span> <b class="bad">manter</b></span>
        </div>
        <div class="bt2-canvas">
          <svg class="bt2-edges" viewBox="0 0 560 322" aria-hidden="true">
            <g class="rpb-wires">
              ${wires.map((d,i)=>`<path style="--i:${i}" d="${d}"/>`).join('')}
              <path class="cross" style="--i:10" d="M346 34C373 34 373 154 400 154"/>
            </g>
            <path class="rpb-broken" d="M346 194C373 194 373 244 400 244"/>
            <g class="rpb-cut"><path d="M366 212l14 14m0-14-14 14"/><circle cx="373" cy="219" r="10"/></g>
            <text class="rpb-cutlabel" x="296" y="238">API mudou</text>
          </svg>
          <span class="rpb-dot" style="offset-path:path('M154 54C180 54 180 34 206 34');animation-duration:2.8s"></span>
          <span class="rpb-dot alt" style="offset-path:path('M346 114C373 114 373 154 400 154');animation-duration:3.2s;animation-delay:.8s"></span>
          <span class="rpb-dot" style="offset-path:path('M154 144C180 144 180 194 206 194');animation-duration:3s;animation-delay:1.5s"></span>
          ${nodes.map(([cls,ico,name,cap,x,y],i)=>`<div class="rpb-node ${cls} rv" style="--d:${4+(i%4)};left:${x}px;top:${y}px"><span class="rpb-ico"><svg class="ico" aria-hidden="true"><use href="#${ico}"></use></svg></span><div><b>${name}</b><em>${cap}</em></div></div>`).join('\n          ')}
          <span class="bt2-redo rv" style="--d:8"><svg class="ico" aria-hidden="true"><use href="#i-repeat"></use></svg>Refazer tudo a cada cliente</span>
        </div>
      </section>

      <div class="bt2-eq rv" style="--d:8">
        <span>Ferramentas soltas</span><i>+</i><span>Automação frágil</span><i>=</i><b>perda de tempo e dinheiro.</b>
      </div>
    </div>`
};
