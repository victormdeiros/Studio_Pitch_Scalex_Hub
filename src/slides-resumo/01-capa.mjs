// Capa do pitch resumido, com a mesma direção de arte da apresentação completa.
import base from '../slides/01-capa.mjs';

const html=base.html
  .replace('class="cover-title rv"','class="cover-title btk-title rv"')
  .replace('A tecnologia por trás de <span class="grad-text">quem vende tecnologia.</span>','Plataforma própria que entrega centralidade das ferramentas comerciais e possibilidade de revenda <span class="grad-text">com a marca do revendedor.</span>')
  .replace('<p class="cover-sub rv" style="--d:2">Apresentação para investidores</p>',`<div class="btk-fronts rv" style="--d:2">
          <p><b>Para quem precisa escalar</b> automação de atendimento: tecnologia com um ecossistema comercial integrado.</p>
          <p><b>Para grandes empresas:</b> um sistema comercial integrado, com IA.</p>
        </div>`)
  .replace('Scale • Execute • Centralize','Centralize • Execute • Scale')
  .replace('</div>\n      </div>\n      <div class="cover-mark','</div>\n        <div class="cover-badge rv" style="--d:3"><i></i>Victor Medeiros · Fundador</div>\n      </div>\n      <div class="cover-mark');

export default {
  ...base,
  id:'resumo-capa',
  title:'Plataforma própria que entrega centralidade das ferramentas comerciais e possibilidade de revenda com a marca do revendedor.',
  notes:[
    'TEMPO ALVO: 10 segundos',
    'ABERTURA',
    [
      'Victor · fundador da ScaleX Hub',
      'Plataforma própria: centralidade das ferramentas comerciais',
      'Revenda com a marca do revendedor',
      'Para quem escala automação de atendimento',
      'Para grandes empresas: sistema comercial integrado'
    ]
  ],
  html
};
