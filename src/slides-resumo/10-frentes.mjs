// Slide 4 do pitch: o conceito central — uma tecnologia, duas frentes de mercado, um único propósito.
export default {
  id:'resumo-frentes',
  title:'Uma tecnologia. Duas frentes. Um único propósito.',
  theme:'dark',
  number:'04',
  notes:[
    'TEMPO ALVO: 10 segundos',
    [
      'Mesma tecnologia, duas frentes',
      'Revendedores: agências e consultorias',
      'Enterprise: +300 usuários',
      'Necessidades diferentes, um propósito'
    ]
  ],
  html:`
    <div class="btf">
      <div class="btf-glow" aria-hidden="true"></div>
      <header class="bt-head">
        <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-route"></use></svg>Duas frentes de mercado</p>
        <h2 class="bt-title rv" style="--d:1">Uma tecnologia. Duas frentes. <span class="grad-text">Um único propósito.</span></h2>
      </header>

      <div class="btf-stage">
        <svg class="btf-wires" viewBox="0 0 1140 340" aria-hidden="true">
          <path d="M470 170H384"/>
          <path d="M670 170H756"/>
        </svg>

        <article class="btf-card res rv" style="--d:2">
          <span class="btf-tag">Frente 1 · principal</span>
          <span class="btf-ico"><svg class="ico" aria-hidden="true"><use href="#i-users"></use></svg></span>
          <h3>Revendedores de tecnologia</h3>
          <p class="btf-who">Agências e consultorias</p>
          <div class="btf-needs">
            <span><svg class="ico" aria-hidden="true"><use href="#i-layers"></use></svg>Ampliar portfólio</span>
            <span><svg class="ico" aria-hidden="true"><use href="#i-clock"></use></svg>Acelerar implantações</span>
            <span><svg class="ico" aria-hidden="true"><use href="#i-trend"></use></svg>Escalar operações</span>
          </div>
        </article>

        <div class="btf-core rv-soft" style="--d:2" aria-hidden="true">
          <span class="btf-ring r1"></span>
          <span class="btf-ring r2"></span>
          <img src="assets/brand/simbolo-colorido-1024.png" alt="">
          <small>Um ecossistema tecnológico</small>
        </div>

        <article class="btf-card ent rv" style="--d:3">
          <span class="btf-tag">Frente 2</span>
          <span class="btf-ico"><svg class="ico" aria-hidden="true"><use href="#i-building"></use></svg></span>
          <h3>Enterprise</h3>
          <p class="btf-who">Organizações com +300 usuários</p>
          <div class="btf-needs">
            <span><svg class="ico" aria-hidden="true"><use href="#i-grid"></use></svg>Centralizar e organizar</span>
            <span><svg class="ico" aria-hidden="true"><use href="#i-bot"></use></svg>Automatizar com IA</span>
            <span><svg class="ico" aria-hidden="true"><use href="#i-shield"></use></svg>Segurança e personalização</span>
          </div>
        </article>
      </div>

      <p class="bt-motto rv" style="--d:5"><span>Centralize.</span><span>Execute.</span><span>Scale.</span></p>
    </div>`
};
