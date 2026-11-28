// Capa do pitch resumido, com a mesma direção de arte da apresentação completa.
import base from '../slides/01-capa.mjs';

const html=base.html
  .replace('class="cover-title rv"','class="cover-title btk-title rv"')
  .replace('A tecnologia por trás de <span class="grad-text">quem vende tecnologia.</span>','Software que entrega centralidade de ferramentas, dados e <span class="grad-text">automação por IA.</span>')
  .replace('<p class="cover-sub rv" style="--d:2">Apresentação para investidores</p>',`<div class="btk-fronts rv" style="--d:2">
          <p><b>Para quem revende:</b> marca própria e a possibilidade de democratizar a IA em pequenos e médios negócios.</p>
          <p><b>Para grandes empresas:</b> alto impacto econômico e produtivo.</p>
        </div>`)
  .replace('Scale • Execute • Centralize','Centralize • Execute • Scale')
  .replace('</div>\n      </div>\n      <div class="cover-mark','</div>\n        <div class="cover-badge rv" style="--d:3"><i></i>Victor Medeiros · Fundador</div>\n      </div>\n      <div class="cover-mark');

export default {
  ...base,
  id:'resumo-capa',
  title:'Software que entrega centralidade de ferramentas, dados e automação por IA.',
  notes:[
    'TEMPO ALVO: 10 segundos',
    'ABERTURA',
    [
      'Victor · fundador da ScaleX Hub',
      'Software: ferramentas, dados e automação por IA num lugar só',
      'Quem revende: marca própria · IA para pequenos e médios',
      'Grandes empresas: alto impacto econômico e produtivo'
    ]
  ],
  html
};
