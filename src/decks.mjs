import {slides as detalhado} from './deck.mjs';
import {slides as resumo} from './slides-resumo.mjs';

export const decks=[
  {
    id:'detalhado',
    slug:'',
    label:'Apresentação para investidores',
    switchLabel:'Resumo',
    switchHref:'resumo/index.html',
    title:'ScaleX Hub — Apresentação para investidores',
    description:'Apresentação completa para investidores da ScaleX Hub, 2026. 20 slides com design dinâmico.',
    slides:detalhado,
    editable:true,
    contentPath:'content.json',
    publishPath:'content.json',
    applyOrder:true
  },
  {
    id:'resumo',
    slug:'resumo',
    label:'Pitch resumido',
    switchLabel:'Completa',
    switchHref:'../index.html',
    title:'ScaleX Hub — Pitch resumido',
    description:'Pitch comercial resumido da ScaleX Hub para agências e empresas enterprise.',
    slides:resumo,
    editable:true,
    contentPath:'content.json',
    publishPath:'resumo/content.json',
    applyOrder:true,
    extraStyles:['src/styles/resumo.css'],
    extraScripts:['src/resumo-presenter.js'],
    shellText:[
      ['<h1 id="gate-title">Apresentação para investidores</h1>','<h1 id="gate-title">Pitch ScaleX Hub</h1>'],
      ['<span>Entrada do investidor</span>','<span></span>']
    ]
  }
];

export const deckBySlug=slug=>decks.find(deck=>deck.slug===String(slug||'').replace(/^\/+|\/+$/g,''));
