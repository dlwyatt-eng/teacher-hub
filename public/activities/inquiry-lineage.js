'use strict';
(() => {
 const root=document.getElementById('source-lineage');if(!root)return;
 const reveal=document.getElementById('lineage-reveal');
 const project=document.getElementById('lineage-project');
 const summary=root.querySelector('summary');
 function exit(){document.documentElement.classList.remove('lineage-project');project.setAttribute('aria-pressed','false');}
 project.addEventListener('click',()=>{const on=document.documentElement.classList.toggle('lineage-project');project.setAttribute('aria-pressed',String(on));project.textContent=on?'Exit comparison projection':'Project this comparison';});
 function reset(){reveal.open=false;exit();project.textContent='Project this comparison';summary.focus();}
 document.getElementById('lineage-reset').addEventListener('click',reset);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('lineage-project')){exit();project.textContent='Project this comparison';project.focus();}});
 root.addEventListener('toggle',()=>{if(!root.open){exit();project.textContent='Project this comparison';}});
 function launch(){if(location.hash!=='#source-lineage')return;document.getElementById('move-tab-1')?.click();root.open=true;summary.focus();root.scrollIntoView?.({block:'start'});}
 window.addEventListener('hashchange',launch);launch();
})();
