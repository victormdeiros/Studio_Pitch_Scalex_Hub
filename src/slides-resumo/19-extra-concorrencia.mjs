// Slide extra do pitch, depois do fechamento: quadro da concorrência, só se sobrar tempo. Sem valores financeiros.
const yes='<span class="cmp-y">✓</span>',no='<span class="cmp-n">—</span>',hub='<span class="cmp-h"><svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg></span>';
const rows=[
  ['Planos para revenda',yes,no],
  ['Trilha comercial completa',yes,no],
  ['Implantação sem desenvolvimento',no,yes],
  ['IA automatizada e humanizada',no,yes]
];

export default {
  id:'resumo-extra-concorrencia',
  title:'Os concorrentes diretos validam a demanda.',
  theme:'dark',
  number:'11',
  notes:[
    'EXTRA · FORA DOS 3 MINUTOS: usar só se sobrar tempo (cerca de 15 segundos)',
    [
      'Concorrentes diretos validam a demanda',
      'HighLevel: planos e trilha comercial',
      'Zaia: low code e IA humanizada',
      'ScaleX: as quatro capacidades juntas',
      'Competimos por simplicidade, centralização e escala'
    ],
    'HighLevel: plataforma global para agências, 2,2 milhões de negócios atendidos em 2025 (site oficial). Zaia: plataforma brasileira de agentes de IA, com centenas de agências revendendo (autodeclarado).',
    'Comparação por categoria, a partir do posicionamento público das ferramentas. Concorrentes indiretos, peças do stack: Kommo, Pipedrive, HubSpot, ManyChat, Blip, Chatbase, n8n, Make e Zapier.'
  ],
  html:`
    <div class="comp cmp">
      <header class="comp-head">
        <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-trend"></use></svg>Extra · Concorrência</p>
        <h2 class="h2 rv" style="--d:1">Os concorrentes diretos <span class="grad-text">validam a demanda.</span></h2>
        <p class="cmp-lead rv" style="--d:2">Já existe quem venda infraestrutura de automação por meio de parceiros.</p>
      </header>

      <section class="cmp-cards">
        <article class="cmp-card rv" style="--d:3">
          <div class="comp-top"><p class="comp-name">HighLevel</p><span class="comp-region">Global</span></div>
          <p class="comp-metric">2,2 mi</p>
          <p class="comp-sub">de negócios atendidos em 2025 · plataforma para agências</p>
        </article>
        <article class="cmp-card rv" style="--d:4">
          <div class="comp-top"><p class="comp-name">Zaia</p><span class="comp-region">Brasil</span></div>
          <p class="comp-metric">Centenas</p>
          <p class="comp-sub">de agências revendendo · plataforma de agentes de IA</p>
        </article>
      </section>

      <section class="cmp-table rv" style="--d:5" aria-label="Comparação por capacidade">
        <div class="cmp-row cmp-th"><span></span><span>HighLevel</span><span>Zaia</span><span class="cmp-hubcol"><img src="assets/brand/simbolo-colorido-1024.png" alt="">ScaleX Hub</span></div>
        ${rows.map(([name,a,b])=>`<div class="cmp-row"><span>${name}</span><span>${a}</span><span>${b}</span><span class="cmp-hubcol">${hub}</span></div>`).join('')}
      </section>

      <div class="comp-gap rv" style="--d:6">
        <span class="q-line"></span>
        <p>A oportunidade já foi identificada. <span>Competimos por simplicidade, centralização e escala.</span></p>
      </div>
      <p class="comp-foot rv" style="--d:7">Comparação por categoria, a partir do posicionamento público. Fontes: HighLevel, site oficial (2025); Zaia, divulgação comercial (2025, autodeclarado).</p>
    </div>`
};
