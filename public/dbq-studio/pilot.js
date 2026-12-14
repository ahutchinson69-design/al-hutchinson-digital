'use strict';
const pilotFields=Object.freeze([
 'Request and current form', 'Dated evidence and Veteran attribution', 'Supported diagnosis',
 'Measured and estimated findings', 'Function, remarks and sign-off', 'Opinion routing and rationale (if requested)',
 'QA reconciliation and authorized routing'
]);
function scorePilot(values, unsupported, contradictions) {
  if (values.length!==pilotFields.length || values.some(v=>!['met','missing','na'].includes(v))
    || !Number.isInteger(unsupported)||unsupported<0||!Number.isInteger(contradictions)||contradictions<0) return null;
  const applicable=values.filter(v=>v!=='na').length, met=values.filter(v=>v==='met').length;
  if (!applicable) return null;
  return {applicable,met,ready:met===applicable&&unsupported===0&&contradictions===0};
}
if(typeof module!=='undefined')module.exports={pilotFields,scorePilot};
if(typeof document!=='undefined'){
 const ratings=document.querySelector('#ratings'), form=document.querySelector('#pilot-score'), result=document.querySelector('#pilot-result');
 for(const [i,item] of pilotFields.entries()){
  const label=document.createElement('label'), select=document.createElement('select'); label.append(item); select.name='rating'+i; select.required=true;
  for(const [key,name] of [['','Select rating'],['met','Complete and supported'],['missing','Missing or not supported'],['na','Not applicable']]){const option=document.createElement('option');option.value=key;option.textContent=name;select.append(option);}
  label.append(select);ratings.append(label);
 }
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const v=[...ratings.querySelectorAll('select')].map(x=>x.value), u=form.querySelector('#unsupported').valueAsNumber,c=form.querySelector('#contradictions').valueAsNumber, mins=form.querySelector('#minutes').valueAsNumber;
  const s=scorePilot(v,u,c);if(!s){result.textContent='Select all ratings and at least one applicable field group.';result.dataset.state='retry';return;}
  result.textContent=s.met+'/'+s.applicable+' applicable groups met. '+u+' unsupported assertions; '+c+' contradictions. '+(Number.isFinite(mins)?'Correction time: '+mins+' minutes. ':'Correction time not recorded. ')+(s.ready?'Meets the Studio first-pass practice rule.':'Needs review under the Studio practice rule.')+' This is not VA acceptance.';
  result.dataset.state=s.ready?'pass':'retry';
 });
 form.addEventListener('reset',()=>{result.textContent='';delete result.dataset.state;});
}
