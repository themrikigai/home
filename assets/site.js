'use strict';
document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
const current=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.site-header nav a').forEach(a=>{if(a.getAttribute('href').split('/').pop()===current)a.setAttribute('aria-current','page')});
const search=document.getElementById('search');if(search){const cards=[...document.querySelectorAll('#stories .story')];search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();let count=0;cards.forEach(c=>{const match=c.dataset.title.toLowerCase().includes(q);c.hidden=!match;if(match)count++});document.getElementById('result-count').textContent=`${count} ${count===1?'entry':'entries'}`;document.getElementById('no-results').hidden=count!==0});}
