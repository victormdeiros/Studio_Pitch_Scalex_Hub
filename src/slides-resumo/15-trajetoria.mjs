// Slide 9 do pitch: trajetória e credibilidade — da operação à plataforma, sem valores financeiros.
// Clientes que validaram o MVP da plataforma em 2026, informado pelo fundador.
const mvpClients=10;

export default {
  id:'resumo-trajetoria',
  title:'Nascemos da operação. Construímos a tecnologia.',
  theme:'light',
  number:'09',
  notes:[
    'TEMPO ALVO: 20 segundos',
    [
      '+70 empresas automatizadas (2024–25)',
      'Vivemos a dor → criamos a plataforma',
      `2026: MVP validado com ${mvpClients} clientes`,
      'Embarcados no Porto Digital, Recife'
    ],
    'As empresas atendidas em 2024 e 2025 são clientes da operação anterior, de serviço (agência Hub ConverseIA), não clientes pagantes da plataforma SaaS.',
    'Passamos por pré-aceleração, com mentorias que apoiaram o dimensionamento do mercado.'
  ],
  html:`
    <div class="rtr btt">
      <header class="rtr-head">
        <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-route"></use></svg>Trajetória e credibilidade</p>
        <h2 class="rtr-title rv" style="--d:1">Nascemos da operação. <span class="grad-text">Construímos a tecnologia.</span></h2>
      </header>

      <div class="rtr-years">
        <article class="rtr-year rv" style="--d:2">
          <div class="rtr-top"><b>2024</b><span class="rtr-tag">Realizado</span></div>
          <p class="rtr-n"><b>~20</b><span>empresas com atendimento automatizado</span></p>
          <p class="rtr-d">Automação implementada na prática.</p>
        </article>
        <article class="rtr-year rv" style="--d:3">
          <div class="rtr-top"><b>2025</b><span class="rtr-tag">Realizado</span></div>
          <p class="rtr-n"><b>~50</b><span>empresas com atendimento automatizado</span></p>
          <p class="rtr-d">A dor do mercado vivida na pele.</p>
        </article>
        <article class="rtr-year build rv" style="--d:4">
          <div class="rtr-top"><b>2026</b><span class="rtr-tag est">Plataforma própria</span></div>
          <p class="rtr-n"><b>${mvpClients}</b><span>clientes validaram o MVP da plataforma</span></p>
          <p class="rtr-d"><strong>Tecnologia desenvolvida pela ScaleX Hub.</strong></p>
        </article>
      </div>

      <div class="btt-proof">
        <span class="rv" style="--d:5"><i><svg class="ico" aria-hidden="true"><use href="#i-briefcase"></use></svg></i><b>+70 empresas</b>atendidas entre 2024 e 2025</span>
        <span class="rv" style="--d:6"><i><svg class="ico" aria-hidden="true"><use href="#i-building"></use></svg></i><b>Porto Digital · Recife</b>empresa embarcada</span>
        <span class="rv" style="--d:7"><i><svg class="ico" aria-hidden="true"><use href="#i-route"></use></svg></i><b>Pré-aceleração</b>mentorias de mercado</span>
      </div>
      <p class="rtr-foot rv" style="--d:8">2024 e 2025: empresas atendidas na operação anterior, de serviço. 2026: clientes que validaram o MVP da plataforma.</p>
    </div>`
};
