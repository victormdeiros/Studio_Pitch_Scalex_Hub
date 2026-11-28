// Slide 5 do pitch: frente de revendedores — a ScaleX fornece a tecnologia, o revendedor leva aos nichos.
const svg=d=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const nichos=[
  ['Advocacia','<path d="M12 4v16M8 20h8M5 7h14"/><path d="M5 7 2.5 13a2.5 2.5 0 0 0 5 0L5 7ZM19 7l-2.5 6a2.5 2.5 0 0 0 5 0L19 7Z"/>'],
  ['Imobiliário','<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'],
  ['Hotelaria','<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>'],
  ['Clínicas','<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>']
];
const revendedores=[
  ['i-workflow','Agências de automação'],
  ['i-megaphone','Agências de marketing'],
  ['i-briefcase','Consultorias de tecnologia'],
  ['i-bot','Profissionais que vendem IA']
];
// Centros verticais das quatro linhas de revendedores no palco (px), usados nos fios.
const ys=[48,128,208,288];

export default {
  id:'resumo-revendedores',
  title:'Revendedores: sua marca, nossa tecnologia.',
  theme:'dark',
  number:'05',
  notes:[
    'TEMPO ALVO: 30 segundos',
    [
      'Frente principal: quem vende IA',
      'Agências, consultorias, profissionais de IA',
      'Levam a advocacia, imóveis, hotéis, clínicas…',
      'Um revendedor → muitas empresas',
      'Com a marca deles, sem programar',
      'Nós escalamos a tecnologia; eles, as soluções'
    ],
    'Público direto: agências de automação, agências de marketing, consultorias de tecnologia e empresas e profissionais que comercializam e implementam soluções de IA. Público indireto: as empresas atendidas pelos revendedores. Os nichos são exemplos, não uma lista fechada.'
  ],
  html:`
    <div class="btr">
      <header class="bt-head">
        <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-users"></use></svg>Frente 1 · Revendedores · nossa frente principal</p>
        <h2 class="bt-title rv" style="--d:1">Sua marca, <span class="grad-text">nossa tecnologia.</span></h2>
      </header>

      <div class="btr-labels rv" style="--d:2">
        <span class="l1">Fornece a tecnologia</span>
        <span class="l2"><b>Público direto</b> · revendem e implementam</span>
        <span class="l3"><b>Público indireto</b> · usam no dia a dia</span>
      </div>

      <div class="btr-stage">
        <svg class="btr-wires" viewBox="0 0 1140 336" aria-hidden="true">
          <g class="w1">${ys.map(y=>`<path d="M214 168C270 168 266 ${y} 330 ${y}"/>`).join('')}</g>
          <g class="w2">${ys.map(y=>`<path d="M650 ${y}C700 ${y} 690 168 724 168"/>`).join('')}<path d="M724 168C744 168 740 92 770 92"/><path d="M724 168C744 168 740 244 770 244"/></g>
          <circle class="btr-node" cx="724" cy="168" r="4"/>
        </svg>
        <span class="btr-pulse" style="offset-path:path('M214 168C270 168 266 48 330 48')"></span>
        <span class="btr-pulse" style="offset-path:path('M214 168C270 168 266 288 330 288');animation-delay:1.3s"></span>
        <span class="btr-pulse alt" style="offset-path:path('M650 128C700 128 690 168 724 168C744 168 740 92 770 92');animation-delay:.7s"></span>
        <span class="btr-pulse alt" style="offset-path:path('M650 208C700 208 690 168 724 168C744 168 740 244 770 244');animation-delay:2s"></span>

        <div class="btr-core rv-soft" style="--d:2">
          <span class="btr-ring"></span>
          <img src="assets/brand/simbolo-colorido-1024.png" alt="">
          <b>ScaleX Hub</b>
        </div>

        <div class="btr-list">
          ${revendedores.map(([ico,label],i)=>`<span class="rv" style="--d:${3+i}"><i><svg class="ico" aria-hidden="true"><use href="#${ico}"></use></svg></i>${label}</span>`).join('\n          ')}
        </div>

        <div class="btr-niches">
          ${nichos.map(([label,d],i)=>`<span class="rv" style="--d:${5+i}"><i>${svg(d)}</i>${label}</span>`).join('\n          ')}
          <em class="rv" style="--d:9">+ outros nichos e empresas finais</em>
        </div>
      </div>

      <p class="bt-takeaway rv" style="--d:9">Nós escalamos a tecnologia. <span>Nossos revendedores escalam as soluções.</span></p>
    </div>`
};
