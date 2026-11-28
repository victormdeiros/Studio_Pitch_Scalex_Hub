// Capa do pitch resumido, com a mesma direção de arte da apresentação completa.
import base from '../slides/01-capa.mjs';

const html=base.html
  .replace('A tecnologia por trás de <span class="grad-text">quem vende tecnologia.</span>','Tecnologia de IA para <span class="grad-text">atendimento e operações.</span>')
  .replace('Apresentação para investidores','Uma tecnologia · Duas frentes de mercado · Um único propósito')
  .replace('Scale • Execute • Centralize','Centralize • Execute • Scale')
  .replace('</p>\n      </div>\n      <div class="cover-mark','</p>\n        <div class="cover-badge rv" style="--d:3"><i></i>Victor Medeiros · Fundador</div>\n      </div>\n      <div class="cover-mark');

export default {
  ...base,
  id:'resumo-capa',
  title:'Tecnologia de IA para atendimento e operações.',
  notes:[
    'TEMPO ALVO: 10 segundos',
    'ABERTURA',
    [
      'Victor · fundador da ScaleX Hub',
      'IA para atendimento e operações',
      'Uma tecnologia · duas frentes · um propósito'
    ]
  ],
  html
};
