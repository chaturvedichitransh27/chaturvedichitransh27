'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const toggle=$('#menu-toggle'), nav=$('#navlinks');
function closeNav(){nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
$$('#navlinks a').forEach(x=>x.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav();});
$$('[data-bench]').forEach(b=>b.addEventListener('click',()=>{
  $$('.bench-switch button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  const relative=b.dataset.bench==='relative';
  $('#before-value').textContent=relative?'100%':'78.15 ms';$('#after-value').textContent=relative?'17.6% of before':'13.77 ms';
}));
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  $$('.project-card').forEach(card=>card.hidden=b.dataset.filter!=='all'&&!card.dataset.category.split(' ').includes(b.dataset.filter));
}));
const details={
sentinel:{label:'PERFORMANCE ENGINEERING',title:'Sentinel',overview:'An API monitoring tool built with a Python SDK and Django REST Framework. The engineering case study investigates the overhead added by instrumentation itself.',bullets:['Simulated 50 users with Locust to study request behavior. Examined where measurement stopped before sending monitoring data, exposing overhead that the SDK’s first timing metric missed.','Investigated database connection establishment; a diagnostic measured 52.51 ms for opening a connection.','In an isolated connection-reuse benchmark, reduced monitoring overhead from 78.15 ms to 13.77 ms — 82.4%. This is not a production-wide API speed claim.','Preserved 78,961 records during a UUID migration; the case study reported 55 passing tests.','Future work: validate concurrent workloads and evaluate a local SQLite queue for asynchronous delivery.'],links:[['Benchmark notes','https://github.com/chaturvedichitransh27/chaturvedichitransh27/blob/main/projects/sentinel.md'],['Simulated dashboard','https://sentinel-django-mjaz.onrender.com/']]},
buildcu:{label:'REAL-USER PRODUCT',title:'BuildCU / CUBE',overview:'Co-built a student platform to discover projects, skills, people and collaboration opportunities. The platform has attracted over 350 registered users.',bullets:['Worked with a teammate across the application, including backend logic, authentication, Django models, database work and deployment.','Enabled students to publish projects, review work and discover people or collaborations by technology.','Visited classes to demonstrate the product, answer doubts and help students get started.','Used direct conversations with students to understand adoption and communicate product value.'],links:[['Browse projects','https://buildcu.in/projects/'],['Project notes','https://github.com/chaturvedichitransh27/chaturvedichitransh27/blob/main/projects/buildcu.md']]},
creo:{label:'HACKATHON PROJECT',title:'CREO',overview:'A creative talent marketplace that connects brand requirements with creator portfolios. Our team reached the top eight out of 800 teams at HacXLerate in Hyderabad.',bullets:['Contributed backend APIs and database work with teammates.','The current Python scorer weighs up to 11 criteria. An optional Gemini estimate can inform creative relevance.','Integrated Gemini-assisted brief generation to help structure project requirements.','Presented the idea and its engineering approach at the grand finale.'],links:[['Live demo','https://creo-0rfd.onrender.com/'],['GitHub source','https://github.com/chaturvedichitransh27/CREO']]},
viva:{label:'AI-ASSISTED LEARNING',title:'VivaBot',overview:'An AI-assisted practice tool that turns uploaded project reports into viva questions, evaluates answers and records feedback.',bullets:['Built with Django REST Framework and Gemini integration.','Extracts text from supported reports including PDF, TXT and DOCX.','Uses ownership checks and stores question, answer and feedback history.'],links:[['Live demo','https://vivabot-yn83.onrender.com/'],['GitHub source','https://github.com/chaturvedichitransh27/VivaBot']]},
order:{label:'EXPLAINABLE BACKEND LOGIC',title:'Order Detector',overview:'A rule-based order risk system that saves explainable risk signals and optionally generates review summaries.',bullets:['Uses deterministic risk rules for signals such as order history, amounts and payment attempts.','Stores risk flags and scoring results for review.','Optional Gemini summaries explain information; AI is not the scoring authority.'],links:[['Try the scoring rules','https://chaturvedichitransh27.github.io/chaturvedichitransh27/order-detector/'],['GitHub source','https://github.com/chaturvedichitransh27/Order-detector']]}
};
const project=$('#project-dialog'), photo=$('#photo-dialog');
let lastFocus=null;
function openDialog(dialog){lastFocus=document.activeElement;dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.dialog-close').focus();}
[project,photo].forEach(d=>{
 d.querySelector('.dialog-close').addEventListener('click',()=>d.close());
 d.addEventListener('click',e=>{if(e.target===d)d.close();});
 d.addEventListener('close',()=>{document.body.style.overflow='';if(lastFocus)lastFocus.focus();lastFocus=null;});
});
$$('[data-project]').forEach(b=>b.addEventListener('click',()=>{
 const info=details[b.dataset.project];if(!info)return;
 $('#detail-label').textContent=info.label;$('#detail-title').textContent=info.title;$('#detail-overview').textContent=info.overview;
 $('#detail-bullets').replaceChildren(...info.bullets.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
 $('#detail-links').replaceChildren(...info.links.map(([name,url])=>{const a=document.createElement('a');a.className='button primary';a.href=url;a.target='_blank';a.rel='noopener';a.textContent=name+' ↗';return a;}));
 openDialog(project);
}));
const galleries={
 hackathon:[
 {src:'assets/speaking.webp',caption:'Presenting our idea at the HacXLerate grand finale.'},
 {src:'assets/team-award.webp',caption:'Our team with HacXLerate certificates at the grand finale.'},
 {src:'assets/award.webp',caption:'HacXLerate recognition in Hyderabad.'},
 {src:'assets/stage.webp',caption:'On stage as a team, at the Hyderabad grand finale.'}],
 cube:[]
};
let activeGallery=[],activePhoto=0;
function showPhoto(index){if(!activeGallery.length)return;activePhoto=(index+activeGallery.length)%activeGallery.length;const item=activeGallery[activePhoto];$('#lightbox-image').src=item.src;$('#lightbox-image').alt=item.caption;$('#lightbox-caption').textContent=item.caption;$('.gallery-prev').hidden=activeGallery.length<2;$('.gallery-next').hidden=activeGallery.length<2;
 $('#lightbox-dots').replaceChildren(...activeGallery.map((_,i)=>{const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label','View photo '+(i+1));dot.setAttribute('aria-current',String(i===activePhoto));dot.addEventListener('click',()=>showPhoto(i));return dot;}));
}
$$('[data-gallery]').forEach(b=>b.addEventListener('click',()=>{activeGallery=galleries[b.dataset.gallery]||[];if(activeGallery.length){showPhoto(Number(b.dataset.photo));openDialog(photo);}}));
$('.gallery-prev').addEventListener('click',()=>showPhoto(activePhoto-1));$('.gallery-next').addEventListener('click',()=>showPhoto(activePhoto+1));
photo.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(activePhoto-1);}if(e.key==='ArrowRight'){e.preventDefault();showPhoto(activePhoto+1);}});
