/* Painel do apresentador do pitch resumido: fala em tópicos e tempo alvo de cada slide.
   Só entra em resumo/index.html. As notas que começam com "• " viram marcadores grandes,
   e o limite do cronômetro sugere 3 minutos, guardado à parte da apresentação completa. */
(function resumoPresenter(){
  'use strict';
  const $=s=>document.querySelector(s);
  const notes=$('#presenter-notes'), dialog=$('#present-dialog'), minutes=$('#present-minutes');
  const TIMER_KEY='scalex.present.minutes.resumo', DEFAULT_MINUTES=3;

  function targetOf(){
    const pos=/Slide (\d+)/.exec(($('#presenter-pos')||{}).textContent||'');
    const slide=pos?document.querySelectorAll('.slide')[Number(pos[1])-1]:null;
    const tpl=slide&&slide.querySelector('.speaker-notes');
    const first=tpl&&tpl.content.querySelector('p');
    const m=first&&/TEMPO ALVO:\s*(\d+)\s*segundos/i.exec(first.textContent);
    return m?m[1]+' s':'';
  }
  function decorate(){
    if(!notes||notes.dataset.topics==='1')return;
    const items=[...notes.querySelectorAll('p')].filter(p=>p.textContent.startsWith('• '));
    if(!items.length)return;
    notes.dataset.topics='1';
    items.forEach(p=>{p.classList.add('topic');p.textContent=p.textContent.slice(2);});
    const target=targetOf();
    if(target){
      const head=document.createElement('p');head.className='topic-target';
      head.textContent='Tempo alvo · '+target;
      notes.prepend(head);
    }
  }
  if(notes){
    // O runtime refaz a lista a cada troca de slide; marcamos de novo a cada vez.
    new MutationObserver(()=>{
      if(notes.dataset.topics==='1'&&notes.querySelector('.topic,.topic-target'))return;
      delete notes.dataset.topics;decorate();
    }).observe(notes,{childList:true});
  }

  if(dialog&&minutes){
    new MutationObserver(()=>{
      if(!dialog.open)return;
      let saved=DEFAULT_MINUTES;
      try{saved=parseFloat(localStorage.getItem(TIMER_KEY))||DEFAULT_MINUTES;}catch(_){}
      minutes.value=String(saved).replace('.',',');
    }).observe(dialog,{attributes:true,attributeFilter:['open']});
    minutes.addEventListener('input',()=>{
      const value=parseFloat(String(minutes.value).replace(',','.'));
      if(value>0){try{localStorage.setItem(TIMER_KEY,String(value));}catch(_){}}
    });
  }
})();
