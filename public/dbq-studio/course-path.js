'use strict';
const checks={
 purpose:{q:'What does the completed DBQ do?',options:['It decides the Veteran’s rating.','It organizes medical evidence for VA’s decision.','It replaces other evidence in the file.'],a:1,why:'The DBQ is evidence. VA considers it with the rest of the record.'},
 role:{q:'What should you do first when Jordan’s Back DBQ arrives?',options:['Order a workup for every possible cause.','Document a diagnosis from the referral.','Read the request and confirm condition, scope, form, and opinion instructions.'],a:2,why:'The request defines the job. Findings and diagnosis follow evidence collection.'},
 fields:{q:'Jordan says flares make it hard to lift groceries. Where does that start?',options:['Section II as an attributed report of function.','Section III as a measured bending limit.','The opinion as proof of service connection.'],a:0,why:'Attribute the Veteran’s statement in history/function. Keep it distinct from measured findings and any supported estimate.'},
 opinion:{q:'The requester asks for both secondary causation and aggravation. What should you deliver?',options:['One combined answer because both concern the same condition.','Two clearly labeled answers with reasoning for each.','Only a severity description.'],a:1,why:'A negative causation answer does not resolve aggravation. Answer both questions separately.'},
 qa:{q:'QA returns the missing flare field. What is the strongest response?',options:['Insert an approximate value to clear the flag.','Leave it blank because the flare was not observed.','Recheck evidence and supply a supported estimate or explain specifically why you cannot.'],a:2,why:'QA supports completeness. You still own the underlying medical judgment and should not invent a number.'}
};
const caseItems=[
 ['First move',['Fill Section I from the referral','Verify the request, current form, and separate opinion','Begin treatment planning'],1,'Start with the question and required deliverables.'],
 ['Record the history',['Label Jordan’s limits as their report in the history/function fields','Treat the lay report as a measured limitation','Omit the report because it is subjective'],0,'Clearly attribute the Veteran’s report; it is evidence, not a measurement.'],
 ['Record the exam and flares',['Use the same value for all motion fields','Write “not observed” and stop','Separate measurements from estimates; support or explain each applicable field'],2,'Record what was observed and distinguish supported estimates from limitations.'],
 ['Write the opinion',['Answer the separate direct question and reconcile both dated injury records','Decide whether the Veteran qualifies','Ignore the later injury because it complicates the narrative'],0,'Address the requested relationship and explain the significance of conflicting evidence.'],
 ['Handle the QA return',['Pick a number that removes the alert','Recheck evidence, correct the flare item, and reconcile linked fields','Tell QA to fill it in'],1,'QA identifies the gap; the examiner corrects it based on evidence.'],
 ['Close out',['Submit the draft without checking it','Give an unrequested rating suggestion','Verify all requested deliverables, sign as required, and route the corrected report'],2,'Check completeness and sign in the authorized process. VA adjudicates.']
];
if(typeof module!=='undefined')module.exports={checks,caseItems};
if(typeof document!=='undefined'){
 const key='dbq-studio-path-v1';
 let done={};
 try{const saved=JSON.parse(localStorage.getItem(key)||'{}'); if(saved&&typeof saved==='object'&&!Array.isArray(saved))done=saved;}catch{}
 const el=(tag,attrs={},value='')=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(value)n.textContent=value;return n};
 const setDone=(name)=>{done[name]=true;try{localStorage.setItem(key,JSON.stringify(done));}catch{}progress();};
 const progress=()=>{const n=Object.keys(checks).filter(k=>done[k]===true).length;const p=document.querySelector('#course-progress');p.textContent=n+'/5 lesson checks passed · '+(done.capstone===true?'case passed':'case not yet passed');};
 function feedback(node,message,state){node.textContent=message;node.dataset.state=state;}
 for(const host of document.querySelectorAll('[data-check]')){
  const id=host.dataset.check, c=checks[id];if(!c)continue;
  const form=el('form',{class:'check'}), field=el('fieldset'), legend=el('legend',{},'Quick check: '+c.q), result=el('p',{class:'feedback',role:'status'});
  field.append(legend);
  c.options.forEach((answer,index)=>{const label=el('label',{class:'choice'});label.append(el('input',{type:'radio',name:'choice',value:String(index)}),el('span',{},answer));field.append(label);});
  form.append(field,el('button',{type:'submit'},'Check answer'),result);
  if(done[id]===true)feedback(result,'Passed previously. You can still practice.','pass');
  form.addEventListener('submit',e=>{e.preventDefault();const picked=form.querySelector('input:checked');if(!picked){feedback(result,'Choose an answer first.','retry');return;}if(Number(picked.value)===c.a){setDone(id);feedback(result,'Correct. '+c.why,'pass');}else feedback(result,'Try again. '+c.why,'retry');});host.replaceChildren(form);
 }
 const cap=document.querySelector('#case-check'), form=el('form',{class:'check'}), selects=[], reasons=[];
 caseItems.forEach(([label,options],i)=>{const row=el('div',{class:'case-row'}),id='case-'+i,select=el('select',{id,'aria-describedby':id+'-why'}),reason=el('p',{id:id+'-why'});select.append(el('option',{value:''},'Choose an action'));options.forEach((choice,idx)=>select.append(el('option',{value:String(idx)},choice)));row.append(el('label',{for:id},(i+1)+'. '+label),select,reason);form.append(row);selects.push(select);reasons.push(reason);});
 const sum=el('p',{class:'feedback',role:'status'});form.append(el('button',{type:'submit'},'Score the case'),sum);cap.append(form);
 if(done.capstone===true)feedback(sum,'Passed previously. You can repeat the case.','pass');
 form.addEventListener('submit',e=>{e.preventDefault();let correct=0;caseItems.forEach(([, ,answer,why],i)=>{const chosen=selects[i].value;const ok=chosen!==''&&Number(chosen)===answer;if(ok)correct++;feedback(reasons[i],(chosen===''?'Choose an action. ':ok?'Correct. ':'Reconsider. ')+why,ok?'pass':'retry');});if(correct===caseItems.length){setDone('capstone');feedback(sum,'6/6 passed. You completed the simulated workflow. This is a practice result, not a credential.','pass');}else feedback(sum,correct+'/6 correct. Review the feedback and retry the missed decisions.','retry');});
 const links=[...document.querySelectorAll('.rail nav a')];const highlight=()=>{const h=location.hash;for(const l of links){if(l.hash===h)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');}};window.addEventListener('hashchange',highlight);highlight();progress();
}
