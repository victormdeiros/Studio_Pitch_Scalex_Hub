// Slide 18 do pitch resumido: convite comercial.
import base from '../slides/17-fechamento.mjs';

export default {
  ...base,
  id: 'resumo-fechamento',
  title: 'A próxima operação inteligente começa aqui.',
  notes: [
    'TEMPO ALVO: 10 segundos',
    'Agências e grandes empresas podem centralizar, executar e escalar suas operações com inteligência artificial. Vamos conversar?',
    'Convite para conhecer a plataforma e conversar sobre uma parceria ou implantação enterprise.'
  ],
  html: `
    <div class="s11-content s11-invite">
      <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg>Convite para parceiros e empresas</p>
      <h1 class="display rv" style="--d:1">Centralize sua operação.<br><span class="grad-text">Execute e escale com IA.</span></h1>
      <p class="s11-motto rv" style="--d:2"><b>ScaleX Hub</b> — Centralize. Execute. Scale.</p>
      <span class="cta rv" style="--d:3">Vamos conversar?</span>
    </div>
    <div class="s11-ring" aria-hidden="true"></div>
    <figure class="s11-mark rv-soft" style="--d:4" aria-hidden="true"><img src="assets/brand/simbolo-colorido-1024.png" alt=""></figure>
    <div class="s11-contact rv" style="--d:4"><div><b>ScaleX Hub</b><span>scalexhub.com.br</span></div></div>`
};
