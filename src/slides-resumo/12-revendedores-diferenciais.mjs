// Slide 6 do pitch: diferenciais para revendedores, um cartão por diferencial e um mini-visual em cada.
export default {
  id:'resumo-revendedores-diferenciais',
  title:'Por que revendedores escolhem a ScaleX Hub.',
  theme:'dark',
  number:'06',
  notes:[
    'TEMPO ALVO: 20 segundos',
    [
      'Portfólio amplo, sem desenvolver',
      'Easy Code: implanta rápido e replica',
      'Modular: uma solução por nicho',
      'White-label: a marca do revendedor',
      'Tudo em um único ecossistema'
    ],
    'Easy Code é a arquitetura da plataforma que reduz a complexidade técnica: recursos ativados e configurados sem desenvolvimento de código, o que acelera a implantação e facilita replicar uma operação em novos clientes.'
  ],
  html:`
    <div class="btd">
      <header class="bt-head">
        <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-spark"></use></svg>Frente 1 · Revendedores · diferenciais</p>
        <h2 class="bt-title rv" style="--d:1">Por que revendedores escolhem <span class="grad-text">a ScaleX Hub.</span></h2>
      </header>

      <div class="btd-grid">
        <article class="btd-card rv" style="--d:2">
          <span class="btd-n">01</span>
          <span class="btd-ico"><svg class="ico" aria-hidden="true"><use href="#i-layers"></use></svg></span>
          <h3>Portfólio amplo</h3>
          <p>Mais soluções para vender, sem desenvolver tecnologia nem somar ferramentas.</p>
          <div class="btd-vis stack" aria-hidden="true"><i>Atendimento</i><i>CRM</i><i>Agentes de IA</i><i>Automações</i></div>
        </article>
        <article class="btd-card rv" style="--d:3">
          <span class="btd-n">02</span>
          <span class="btd-ico"><svg class="ico" aria-hidden="true"><use href="#i-code"></use></svg></span>
          <h3>Escala com Easy Code</h3>
          <p>Menos complexidade técnica. Implantação rápida e fácil de replicar.</p>
          <div class="btd-vis toggles" aria-hidden="true"><span>Cliente A<i><b></b></i></span><span>Cliente B<i><b></b></i></span><span>Cliente C<i><b></b></i></span></div>
        </article>
        <article class="btd-card rv" style="--d:4">
          <span class="btd-n">03</span>
          <span class="btd-ico"><svg class="ico" aria-hidden="true"><use href="#i-grid"></use></svg></span>
          <h3>Modular e vertical</h3>
          <p>Módulos combinados para a dor de cada nicho. Soluções especializadas e replicáveis.</p>
          <div class="btd-vis modules" aria-hidden="true"><i class="on"></i><i></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><em>Advocacia</em><em>Clínicas</em></div>
        </article>
        <article class="btd-card rv" style="--d:5">
          <span class="btd-n">04</span>
          <span class="btd-ico"><svg class="ico" aria-hidden="true"><use href="#i-tag"></use></svg></span>
          <h3>White-label</h3>
          <p>A tecnologia vendida com a marca do revendedor. Mais força e autonomia comercial.</p>
          <div class="btd-vis brand" aria-hidden="true"><span><i>SM</i>Sua marca</span><small>powered by tecnologia ScaleX</small></div>
        </article>
        <article class="btd-card rv" style="--d:6">
          <span class="btd-n">05</span>
          <span class="btd-ico"><svg class="ico" aria-hidden="true"><use href="#i-target"></use></svg></span>
          <h3>Centralização</h3>
          <p>Comercial, atendimento, automações e IA em um único ecossistema.</p>
          <div class="btd-vis hub" aria-hidden="true"><i></i><i></i><i></i><i></i><img src="assets/brand/simbolo-colorido-1024.png" alt=""></div>
        </article>
      </div>

      <div class="btd-out rv" style="--d:7">
        <span>Para revendedores</span>
        <b><svg class="ico" aria-hidden="true"><use href="#i-layers"></use></svg>Ampliar portfólio</b>
        <b><svg class="ico" aria-hidden="true"><use href="#i-clock"></use></svg>Acelerar implantações</b>
        <b><svg class="ico" aria-hidden="true"><use href="#i-trend"></use></svg>Escalar operações</b>
      </div>
    </div>`
};
