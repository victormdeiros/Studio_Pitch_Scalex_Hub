// Slide 10 do pitch resumido: encerramento — quem vai ser dono da infraestrutura de atendimento por IA.
import base from '../slides/17-fechamento.mjs';

export default {
  ...base,
  id: 'resumo-fechamento',
  title: 'A infraestrutura da automação de atendimento por IA vai ter dono.',
  notes: [
    'TEMPO ALVO: 10 segundos',
    [
      'Essa infraestrutura vai ter dono',
      'E você pode ser um deles',
      'Revendedores e grandes empresas',
      'Vamos conversar?'
    ],
    'Convite para conhecer a plataforma e conversar sobre revenda, parceria ou implantação enterprise.'
  ],
  html: `
    <div class="s11-content s11-invite">
      <p class="kicker rv" style="--d:0"><span class="k-line"></span><svg class="ico" aria-hidden="true"><use href="#i-arrow"></use></svg>Para revendedores e grandes empresas</p>
      <h1 class="display btz-final rv" style="--d:1">A infraestrutura da automação de atendimento por IA vai ter dono.<br><span class="grad-text">E você pode ser um deles.</span></h1>
      <div class="btz-fronts rv" style="--d:2">
        <span><b>Revendedores</b>ampliar portfólio, acelerar e escalar</span>
        <span><b>Enterprise</b>centralizar e automatizar com segurança</span>
      </div>
      <p class="s11-motto rv" style="--d:3"><b>ScaleX Hub</b> — Centralize. Execute. Scale.</p>
      <span class="cta rv" style="--d:4">Vamos conversar?</span>
    </div>
    <div class="s11-ring" aria-hidden="true"></div>
    <figure class="s11-mark rv-soft" style="--d:4" aria-hidden="true"><img src="assets/brand/simbolo-colorido-1024.png" alt=""></figure>
    <div class="s11-contact rv" style="--d:4"><div><b>ScaleX Hub</b><span>scalexhub.com.br</span></div></div>`
};
