'use strict';
function drillPass(selected, expected){return typeof selected==='string' && selected.length>0 && selected===expected;}
if(typeof module!=='undefined')module.exports={drillPass};
if(typeof document!=='undefined'){
 document.querySelectorAll('form[data-drill]').forEach(form=>form.addEventListener('submit',event=>{
  event.preventDefault();
  const selected=form.querySelector('input[name="choice"]:checked'), feedback=form.querySelector('[role="status"]');
  if(!drillPass(selected?.value,form.dataset.answer)){
    feedback.textContent='Try again. Use only the evidence and exact question provided.';
    feedback.dataset.state='retry';return;
  }
  feedback.textContent=form.querySelector('template').content.textContent.trim();
  feedback.dataset.state='pass';
  if(form.dataset.next){const next=document.getElementById(form.dataset.next);next.hidden=false;}
 }));
}
