import capa from './slides-resumo/01-capa.mjs';
import problema from './slides-resumo/07-problema-ferramentas.mjs';
import solucao from './slides-resumo/09-solucao-ferramentas.mjs';
import frentes from './slides-resumo/10-frentes.mjs';
import revendedores from './slides-resumo/11-revendedores.mjs';
import revendedoresDiferenciais from './slides-resumo/12-revendedores-diferenciais.mjs';
import enterprise from './slides-resumo/13-enterprise.mjs';
import enterpriseConfianca from './slides-resumo/14-enterprise-confianca.mjs';
import trajetoria from './slides-resumo/15-trajetoria.mjs';
import fechamento from './slides-resumo/18-fechamento.mjs';
import extraConcorrencia from './slides-resumo/19-extra-concorrencia.mjs';
import extraDiferenciais from './slides-resumo/20-extra-diferenciais.mjs';

/* Pitch de 3 minutos para batalha de startups:
   quem somos → problema → solução → duas frentes → revendedores → enterprise → trajetória → convite.
   Uma tecnologia. Duas frentes de mercado. Um único propósito. */
const sequencia=[
  capa,                     // 10s
  problema,                 // 20s
  solucao,                  // 20s
  frentes,                  // 10s
  revendedores,             // 25s
  revendedoresDiferenciais, // 20s
  enterprise,               // 20s
  enterpriseConfianca,      // 25s
  trajetoria,               // 20s
  fechamento,               // 10s → 180s
  // Extras depois do fechamento, fora dos 3 minutos: só se sobrar tempo.
  extraConcorrencia,
  extraDiferenciais
];

// Em cada slide, a primeira nota é o tempo alvo e a segunda é a fala, em tópicos (lista) para o painel do apresentador;
// as demais são apoio para perguntas. Os tópicos saem com "• " e viram marcadores no painel e no PDF de notas.
// A numeração segue a posição na sequência.
export const slides=sequencia.map((slide,i)=>{
  const [tempo,...resto]=slide.notes;
  const [fala,...apoio]=resto.filter(note=>note!=='ABERTURA');
  const roteiro=Array.isArray(fala)?fala.map(t=>'• '+t):[fala];
  return {...slide,number:slide.number?String(i+1).padStart(2,'0'):'',notes:[tempo,'ROTEIRO FALADO',...roteiro,...(apoio.length?['APOIO PARA PERGUNTAS · FORA DO TEMPO DO PITCH',...apoio]:[])]};
});
