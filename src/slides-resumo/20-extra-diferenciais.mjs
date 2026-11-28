// Slide extra do pitch, depois do fechamento: diferenciais da ScaleX, só se sobrar tempo. Sem valores financeiros.
export default {
  id:'resumo-extra-diferenciais',
  title:'A concorrência entrega partes. A ScaleX entrega a operação inteira.',
  theme:'light',
  number:'12',
  notes:[
    'EXTRA · FORA DOS 3 MINUTOS: usar só se sobrar tempo (cerca de 20 segundos)',
    [
      'Concorrência entrega partes; nós, a operação inteira',
      'Código 100% nosso · personalização sem retrabalho',
      'Trilha comercial · implantação fácil · SaaS com sua marca',
      'Próximo salto: PaaS',
      'Tecnologia proprietária'
    ],
    'Diferencial absoluto: personalização e novas features sobre uma base construída do zero, organizada e otimizada, sem refazer a fundação.',
    'PaaS: a base multi-tenant e white-label já existe; faltam o SDK público JavaScript/TypeScript e os componentes de interface para extensões. É o próximo passo, não uma entrega concluída.',
    'Potencial de patente: acompanhamento de parceiros comerciais; orquestração de agentes de IA em múltiplos workspaces; gerenciamento dinâmico de recursos e modelos de IA. Não são patentes concedidas; a proteção está em estruturação.',
    '“Única no Brasil com todas as frentes comerciais integradas e agentes de IA orquestrando tudo” é uma afirmação de posicionamento da ScaleX Hub, não uma pesquisa independente.'
  ],
  html:`
    <div class="dif btx-dif">
      <header class="dif-head">
        <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-spark"></use></svg>Extra · Diferenciais ScaleX Hub</p>
        <h2 class="h2 rv" style="--d:1">A concorrência entrega partes.<br> <span class="grad-text">A ScaleX entrega a operação inteira.</span></h2>
        <p class="lead rv" style="--d:2">Código próprio, base organizada e velocidade para transformar necessidade em feature.</p>
      </header>

      <section class="dif-hero rv" style="--d:3">
        <div class="dif-hero-main">
          <div class="dif-claims"><span class="dif-badge-solid">Diferencial absoluto</span><span class="dif-badge-unique">Única no Brasil</span></div>
          <h3>Personalização <span>sem retrabalho.</span></h3>
          <p>Código 100% nosso e uma base organizada, estruturada e otimizada, construída do zero. A nova feature entra em cima, sem refazer a fundação.</p>
          <p class="dif-unique">Somos a única no Brasil com todas as frentes comerciais integradas e agentes de IA orquestrando tudo.</p>
        </div>
        <div class="dif-stack" aria-hidden="true">
          <span class="dif-layer new"><i>+</i>nova feature</span>
          <span class="dif-layer plug">features plugáveis</span>
          <span class="dif-layer org">base organizada</span>
          <span class="dif-layer core">código 100% nosso</span>
        </div>
      </section>

      <div class="dif-cards">
        <article class="dif-card rv" style="--d:4">
          <span class="dc-num">01</span>
          <span class="dc-ico"><svg class="ico" aria-hidden="true"><use href="#i-route"></use></svg></span>
          <h3>Trilha comercial completa</h3>
          <p>do lead ao fechamento</p>
        </article>
        <article class="dif-card rv" style="--d:5">
          <span class="dc-num">02</span>
          <span class="dc-ico"><svg class="ico" aria-hidden="true"><use href="#i-spark"></use></svg></span>
          <h3>Implantação fácil</h3>
          <p>sem desenvolvimento</p>
        </article>
        <article class="dif-card rv" style="--d:6">
          <span class="dc-num">03</span>
          <span class="dc-ico"><svg class="ico" aria-hidden="true"><use href="#i-layout"></use></svg></span>
          <h3>SaaS com sua expertise</h3>
          <p>marca, domínio e layout</p>
        </article>
        <article class="dif-card next rv" style="--d:6">
          <span class="dc-num">04</span>
          <span class="dc-ico"><svg class="ico" aria-hidden="true"><use href="#i-code"></use></svg></span>
          <span class="dc-badge">próximo salto</span>
          <h3>PaaS</h3>
          <p>SDK JS/TS + UI components</p>
        </article>
      </div>

      <div class="dif-bottom">
        <aside class="dif-ip rv" style="--d:6">
          <div class="dif-ip-head">
            <span class="dif-ip-title"><svg class="ico" aria-hidden="true"><use href="#i-shield"></use></svg>Tecnologia proprietária · potencial de patente</span>
            <span class="dif-ip-note">proteção a estruturar</span>
          </div>
          <div class="dif-ip-chips">
            <div><span>P1</span><b>Parceiros comerciais</b></div>
            <div><span>P2</span><b>Agentes em múltiplos workspaces</b></div>
            <div><span>P3</span><b>Recursos e modelos de IA</b></div>
          </div>
          <p class="dif-ip-note-line"><b>100% do código é nosso.</b> Produto, operação e tecnologia sob nosso controle.</p>
        </aside>
      </div>

      <p class="dif-takeaway rv" style="--d:8">A defesa não está em uma feature. <span>Está na soma: produto, operação e tecnologia proprietária.</span></p>
    </div>`
};
