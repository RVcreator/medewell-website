const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const camps={weekly:{tag:'WEEKLY EYE CARE',title:'A Friday that can<br><em>make a difference.</em>',image:'medewell/eye-theatre-entrance.webp',alt:'Entrance to the Medewell eye theatre',label:'MEDEWELL · KIBAHA',body:'Medewell offers free minor and cataract surgery sessions on Tuesdays and Fridays, for patients identified through screening.',extra:'<div class="day-badges"><span>Tuesday</span><span>Friday</span></div>',note:'Confirm the current schedule, eligibility and screening arrangements with reception before travelling.'},outreach:{tag:'WIPAHS & MEDEWELL',title:'Care that travels.<br><em>Beyond the hospital.</em>',image:'camp.png',alt:'WIPAHS eye care programme community photograph',label:'COMMUNITY EYE CARE',body:'WIPAHS and Medewell organise eye camps in Kibaha and remote villages, providing screenings, medication and surgery support to underserved communities.',extra:'',note:'Contact the team for confirmed outreach locations and dates.'},partners:{tag:'PARTNER ARCHIVE · 2023',title:'Working together.<br><em>Reaching Singida.</em>',image:'hospital.jpg',alt:'Medewell facility photograph, illustrating the partner organisation',label:'MEDEWELL HOSPITAL',body:'On 28 October 2023, Mo Dewji Foundation announced a Medewell partnership for a free Singida eye camp planned for 2–4 November 2023, including screening, glasses, medication and surgery.',extra:'',note:''}};
function showCamp(key,focus=false){const c=camps[key];$$('[data-camp]').forEach(b=>{const on=b.dataset.camp===key;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});$('#campPanel').setAttribute('aria-labelledby','tab-'+key);$('#campPanel').innerHTML=`<div class="camp-layout"><div class="camp-image"><img src="assets/${c.image}" alt="${c.alt}"><span>${c.label}</span></div><div class="camp-info"><p class="eyebrow">${c.tag}</p><h3>${c.title}</h3><p>${c.body}</p>${c.extra}<div class="camp-actions"><a class="textlink" href="tel:+255765677599">Call to enquire →</a><a class="textlink" href="#give">Support this work →</a></div>${c.note ? `<p class="camp-disclaimer">${c.note}</p>` : ''}</div></div>`}showCamp('weekly');$$('[data-camp]').forEach((b,i)=>{b.onclick=()=>showCamp(b.dataset.camp);b.onkeydown=e=>{let next;if(e.key==='ArrowRight')next=(i+1)%3;if(e.key==='ArrowLeft')next=(i+2)%3;if(next!==undefined){e.preventDefault();showCamp($$('[data-camp]')[next].dataset.camp,true)}}});
$$('[data-amount]').forEach(b=>b.onclick=()=>{$$('[data-amount]').forEach(x=>x.classList.toggle('active',x===b));$('#giftAmount').setCustomValidity('');if(b.dataset.amount==='other'){$('#giftAmount').value='';$('#giftAmount').focus()}else $('#giftAmount').value=b.dataset.amount});$('#giftAmount').oninput=()=>{$('#giftAmount').setCustomValidity('');$$('[data-amount]').forEach(b=>b.classList.toggle('active',b.dataset.amount===$('#giftAmount').value))};$('#giftPreview').onclick=()=>{const input=$('#giftAmount'),n=Number(input.value);if(!Number.isFinite(n)||n<1){input.setCustomValidity('Enter an amount of at least USD 1.');input.reportValidity();return}$('#giftSummary').textContent=`You are previewing a one-time contribution of USD ${n.toLocaleString()} towards the eye camp and eye surgery programme.`;$('#giftDialog').showModal()};
const services = [
  {
    "id": "eye",
    "name": "Eye services",
    "tags": "ophthalmology optometry cataract vision",
    "description": "Eye assessments and treatment from the ophthalmology and optometry teams. Medewell also runs free camps for minor eye surgery and cataract surgery.",
    "image": "medewell/eye-theatre-entrance.webp",
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "general",
    "name": "Outpatient care (OPD)",
    "tags": "general doctor consultation",
    "description": "Consultations, diagnostic tests and minor treatments for patients who can go home the same day.",
    "image": "medewell/outpatient.webp",
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "inpatient",
    "name": "Inpatient care (IPD)",
    "tags": "overnight admission ward",
    "description": "Round-the-clock nursing and clinical care for patients admitted for treatment, surgery or observation.",
    "image": "medewell/inpatient-ward.webp",
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "maternity",
    "name": "Maternity and child health",
    "tags": "rch gyn antenatal pregnancy delivery reproductive child",
    "description": "Gynaecology consultations, antenatal and postnatal care, family planning, maternity services and consultations for children under five.",
    "image": null,
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "surgery",
    "name": "Operating theatre",
    "tags": "surgery surgical operation",
    "description": "Facilities for emergency procedures, scheduled operations and day surgery.",
    "image": "medewell/operating-room.webp",
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "pharmacy",
    "name": "Pharmacy",
    "tags": "medicine medication",
    "description": "Dispenses medicines to outpatients and supports the hospital wards and operating theatre.",
    "image": "medewell/pharmacy-shelves.webp",
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "radiology",
    "name": "Radiology",
    "tags": "diagnostic imaging x-ray ultrasound",
    "description": "Diagnostic imaging, including X-ray and ultrasound, to support clinical and surgical care.",
    "image": "medewell/x-ray.webp",
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "lab",
    "name": "Laboratory",
    "tags": "testing samples diagnostics",
    "description": "Analyses samples to help clinicians diagnose conditions, monitor health and guide treatment.",
    "image": "medewell/laboratory.webp",
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "paediatrics",
    "name": "Paediatrics",
    "tags": "children pediatric child",
    "description": "Paediatric consultations for children. Contact reception for clinic times.",
    "image": null,
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "ent",
    "name": "Ear, nose and throat (ENT)",
    "tags": "hearing nose throat ear",
    "description": "Specialist consultations for ear, nose and throat concerns.",
    "image": null,
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  },
  {
    "id": "urology",
    "name": "Urology",
    "tags": "urinary specialist",
    "description": "Specialist consultations for urinary and related concerns.",
    "image": null,
    "schedule": "Call reception on +255 765 677 599 to confirm clinic times and availability."
  }
];
function renderServices(){const q=$('#serviceSearch').value.trim().toLowerCase(),list=services.filter(s=>(s.name+' '+s.tags).toLowerCase().includes(q));$('#serviceGrid').innerHTML=list.map(s=>`<article class="service-card">${s.image ? `<img class="service-photo" src="assets/${s.image}" alt="" loading="lazy">` : ''}<h3>${s.name}</h3><p>${s.description}</p><button data-service="${s.id}">Request an appointment →</button></article>`).join('');$('#serviceEmpty').hidden=list.length>0;$$('[data-service]').forEach(b=>b.onclick=()=>{$('#appointmentService').value=b.dataset.service;updateService();location.hash='appointment'})}$('#serviceSearch').oninput=renderServices;renderServices();$('#appointmentService').innerHTML=services.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');function updateService(){$('#availabilityNote').textContent=services.find(s=>s.id===$('#appointmentService').value).schedule}$('#appointmentService').onchange=updateService;updateService();
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Dar_es_Salaam',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());$('#preferredDate').min=today;
function cleanPhone(value){const p=value.replace(/[\s()-]/g,'');if(/^0[67]\d{8}$/.test(p))return '+255'+p.slice(1);if(/^\+?255[67]\d{8}$/.test(p))return p.startsWith('+')?p:'+'+p;return null}$('#patientPhone').oninput=()=>$('#patientPhone').setCustomValidity('');$('#preferredDate').oninput=()=>$('#preferredDate').setCustomValidity('');const htmlEscape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let request=null;
$('#appointmentForm').onsubmit=e=>{e.preventDefault();const name=$('#patientName').value.trim(),phone=cleanPhone($('#patientPhone').value),date=$('#preferredDate').value;if(!name){$('#patientName').setCustomValidity('Enter a sample name.');$('#patientName').reportValidity();return}$('#patientName').setCustomValidity('');if(!phone){$('#patientPhone').setCustomValidity('Use a Tanzanian mobile number such as 0712 345 678 or +255 712 345 678.');$('#patientPhone').reportValidity();return}if(!date||date<today){$('#preferredDate').setCustomValidity('Choose today or a future date.');$('#preferredDate').reportValidity();return}const service=services.find(s=>s.id===$('#appointmentService').value),period=$('#preferredPeriod').value;request={name,phone,date,service:service.name,period,reference:'DEMO-MW-'+String(Math.floor(Math.random()*9000)+1000)};const formatted=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric'}).format(new Date(date+'T12:00:00'));request.formatted=formatted;$('#appointmentForm').hidden=true;$('#requestResult').hidden=false;$('#bookingStatus').textContent='PENDING · PREVIEW';$('#step2').classList.add('active');$('#smsBubble').innerHTML='<small>PENDING REQUEST · PREVIEW</small><p>Your request would await reception review. No confirmed appointment SMS has been issued.</p>';$('#requestResult').innerHTML=`<div class="result-symbol">✓</div><h3>Your request preview.</h3><p class="request-hint">Awaiting reception review in the proposed live service.</p><dl class="request-summary"><div><dt>Reference</dt><dd>${request.reference}</dd></div><div><dt>Name</dt><dd>${htmlEscape(name)}</dd></div><div><dt>Service</dt><dd>${service.name}</dd></div><div><dt>Preferred date</dt><dd>${formatted}</dd></div><div><dt>Preferred period</dt><dd>${period}</dd></div><div><dt>SMS number</dt><dd>${phone}</dd></div></dl><p class="request-hint">Demonstration: see how the SMS would look after reception confirms an agreed appointment.</p><button class="button secondary-button" id="confirmPreview">Preview reception confirmation →</button><button class="reset-request" id="editRequest">Edit sample request</button>`;$('#confirmPreview').onclick=()=>{const time=period==='morning'?'09:00':'14:00';$('#bookingStatus').textContent='CONFIRMED · SIMULATION';$('#step3').classList.add('active');$('#smsBubble').innerHTML='<small>SMS PREVIEW · NOT SENT</small><p></p>';$('#smsBubble p').textContent=`MEDEWELL: Your appointment is confirmed for ${formatted}, ${time} EAT at Kibaha Mpakani. Ref ${request.reference}. For changes call +255765677599. (Demonstration only)`;$('#confirmPreview').textContent='SMS confirmation preview shown';$('#confirmPreview').disabled=true;$('#requestResult .request-hint').textContent='Simulation only. No appointment is booked and no SMS has been sent.'};$('#editRequest').onclick=resetRequest};function resetRequest(){$('#requestResult').hidden=true;$('#appointmentForm').hidden=false;$('#bookingStatus').textContent='DESIGN PREVIEW';$('#step2').classList.remove('active');$('#step3').classList.remove('active');$('#smsBubble').innerHTML='<small>ILLUSTRATIVE SMS</small><p>Once reception confirms your visit, an SMS will show your appointment date, time and reference.</p>'}$('#patientName').oninput=()=>$('#patientName').setCustomValidity('');
$$('[data-photo]').forEach(b=>b.onclick=()=>{$('#photoLarge').src='assets/'+b.dataset.photo;$('#photoLarge').alt=b.dataset.caption;$('#photoCaption').textContent=b.dataset.caption;$('#photoDialog').showModal()});$$('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));$('.menu').onclick=()=>{const open=$('nav').classList.toggle('open');$('.menu').setAttribute('aria-expanded',String(open))};$$('nav a').forEach(a=>a.onclick=()=>{$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')});

// Published, editable statistics. Animation never creates additional activity.
const impactSlides=[{title:'CARE DELIVERED',metrics:[{value:12347,suffix:'+',label:'Eye patients'},{value:67623,suffix:'+',label:'Patients treated'},{value:200,suffix:'',label:'WIPAHS programme surgeries per month'}]},{title:'COMMUNITY PROGRAMME',metrics:[{value:2,suffix:'',label:'Eye surgery sessions each week'},{value:30,suffix:'+',label:'Years of eye-care partnership'},{value:2005,suffix:'',label:'Registered as an NGO',year:true}]}];
let impactIndex=0,impactAnimation=0,impactVisible=false,impactHovered=false,impactFocused=false;const impactReduced=window.matchMedia('(prefers-reduced-motion: reduce)');let impactPaused=impactReduced.matches;
function drawImpact(index,animate=true){impactIndex=(index+impactSlides.length)%impactSlides.length;const slide=impactSlides[impactIndex],version=++impactAnimation;$('#impactCategory').textContent=slide.title;$('#impactMetrics').innerHTML=slide.metrics.map(m=>`<article class="impact-metric"><strong aria-hidden="true" data-impact-value>${m.year?m.value:(animate&&!impactReduced.matches?'0':m.value.toLocaleString())}${m.suffix}</strong><h3><span class="sr-only">${m.year?m.value:m.value.toLocaleString()}${m.suffix} </span>${m.label}</h3></article>`).join('');$$('[data-impact-page]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.impactPage)===impactIndex)));if(!animate||impactReduced.matches)return;const nodes=$$('[data-impact-value]'),start=performance.now();function frame(now){if(version!==impactAnimation)return;const progress=Math.min(1,(now-start)/1700),eased=1-Math.pow(1-progress,3);nodes.forEach((node,i)=>{const m=slide.metrics[i];node.textContent=(m.year?String(m.value):Math.round(m.value*eased).toLocaleString())+m.suffix});if(progress<1)requestAnimationFrame(frame)}requestAnimationFrame(frame)}
function updateImpactPause(){const b=$('#impactPause');b.textContent=impactPaused?'Play':'Pause';b.setAttribute('aria-label',impactPaused?'Play automatic statistics rotation':'Pause automatic statistics rotation')}
$('#impactPause').onclick=()=>{impactPaused=!impactPaused;updateImpactPause()};$('#impactPrev').onclick=()=>drawImpact(impactIndex-1);$('#impactNext').onclick=()=>drawImpact(impactIndex+1);$$('[data-impact-page]').forEach(b=>b.onclick=()=>drawImpact(Number(b.dataset.impactPage)));const impactBand=$('#impact');impactBand.addEventListener('mouseenter',()=>impactHovered=true);impactBand.addEventListener('mouseleave',()=>impactHovered=false);impactBand.addEventListener('focusin',()=>impactFocused=true);impactBand.addEventListener('focusout',e=>{impactFocused=impactBand.contains(e.relatedTarget)});let impactSeen=false;const impactObserver=new IntersectionObserver(entries=>{impactVisible=entries[0].isIntersecting;if(impactVisible&&!impactSeen){impactSeen=true;drawImpact(0)}},{threshold:.25});impactObserver.observe(impactBand);setInterval(()=>{if(impactVisible&&!impactPaused&&!impactHovered&&!impactFocused&&!document.hidden)drawImpact(impactIndex+1)},8500);updateImpactPause();
function sizeHero(){const offset=$('header').getBoundingClientRect().height+($('.utility')?.getBoundingClientRect().height??0);document.documentElement.style.setProperty('--hero-top',offset+'px')}sizeHero();window.addEventListener('resize',sizeHero);

// Publicly documented project collection, with historical events kept distinct.
const medProjects=[
{id:'eye-care',category:'eye',number:'01',title:'Charitable eye surgery',tag:'EYE CARE',location:'Kibaha',status:'Weekly programme',image:'medewell/eye-theatre-entrance.webp',alt:'Entrance to the Medewell eye theatre',summary:'Minor and cataract surgery sessions for patients identified through screening, with sessions on Tuesdays and Fridays.',detail:'Medewell runs a free eye surgery programme for minor and cataract procedures. Patients are identified through screening. Reception can explain the current assessment and attendance arrangements.',note:'Confirm the schedule with reception before travelling.',support:'eye'},
{id:'outreach',category:'eye',number:'02',title:'Community eye-care outreach',tag:'OUTREACH & PARTNERSHIP',location:'Kibaha & remote villages',status:'Community programme',image:'camp.png',alt:'People pictured in WIPAHS’s community eye-care programme',summary:'A WIPAHS–Medewell partnership bringing screening, medication and surgery support closer to underserved communities.',detail:'WIPAHS and Medewell organise eye camps in Kibaha and remote villages. The programme connects people with screening, medication and appropriate surgical care.',note:'Call to ask about upcoming dates and locations.',support:'eye'},
{id:'maternal-care',category:'maternal',number:'03',title:'Subsidised maternity care',tag:'MATERNAL HEALTH',location:'Medewell, Kibaha',status:'Charitable service',image:'mother.png',alt:'A healthcare worker with a mother and baby pictured on Medewell’s website',summary:'Supporting access to delivery services through the subsidised care described by Medewell.',detail:'Medewell offers subsidised delivery services. Families and prospective partners can contact the hospital to discuss the current service and support arrangements.',note:'Contact reception about eligibility and fees.',support:'contact'},
{id:'singida',category:'archive',number:'04',title:'Singida partner eye camp',tag:'PARTNER ARCHIVE / 2023',location:'Singida',status:'Historical announcement',image:'hospital.jpg',alt:'Medewell hospital buildings illustrating the partner organisation',summary:'Mo Dewji Foundation’s 2023 announcement of a free eye camp with Medewell, planned for 2–4 November in Singida.',detail:'On 28 October 2023, Mo Dewji Foundation announced a Medewell partnership for a free Singida eye camp planned for 2–4 November 2023. The announcement described screening, glasses, medication and surgical care.',note:'',support:'eye'},
{"id": "paediatric-camp", "category": "archive", "title": "Paediatric camp", "tag": "PAST CAMP", "location": "Medewell", "status": "Past camp", "image": "medewell/paediatric-camp.webp", "alt": "Medewell staff member preparing supplies at the paediatric camp", "summary": "A past Medewell camp focused on children’s care.", "detail": "Medewell listed a paediatric camp among its past outreach activities. Contact the hospital to enquire about future camps.", "note": "", "support": "general"},
{"id": "gynaecology-camp", "category": "archive", "title": "Gynaecology camp", "tag": "PAST CAMP", "location": "Medewell", "status": "Past camp", "image": "medewell/hospital.webp", "alt": "Exterior of Medewell Hospital", "summary": "A past Medewell camp focused on gynaecology.", "detail": "Medewell listed a gynaecology camp in its outreach records. Contact reception for current clinic and camp information.", "note": "", "support": "general"}
];
let projectFilter='all';function renderProjects(filter='all'){projectFilter=filter;const list=medProjects.filter(p=>filter==='all'||p.category===filter);$('#projectCount').textContent=list.length + ' projects and programmes';$$('[data-project-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.projectFilter===filter)));$('#projectsGrid').innerHTML=list.map((p,i)=>`<article class="project-card ${i===0&&filter==='all'?'featured':''}"><div class="project-card-media"><img src="assets/${p.image}" alt="${p.alt}" loading="lazy"><span class="project-status ${p.category==='archive'?'archive':''}">${p.status}</span></div><div class="project-card-body"><div class="project-meta"><span>${p.tag}</span></div><h2>${p.title}</h2><p>${p.summary}</p><div class="project-card-footer"><button data-project-open="${p.id}">Explore project →</button>${p.support==='eye'?'<a href="#give">Support eye care →</a>':'<a href="mailto:info@medewell.or.tz">Discuss supporting care →</a>'}</div></div></article>`).join('');$$('[data-project-open]').forEach(b=>b.onclick=()=>location.hash='projects/'+b.dataset.projectOpen)}renderProjects();$$('[data-project-filter]').forEach(b=>b.onclick=()=>renderProjects(b.dataset.projectFilter));
function openProject(id){const p=medProjects.find(x=>x.id===id);if(!p)return;$('#projectDetail').innerHTML=`<img class="project-detail-photo" src="assets/${p.image}" alt="${p.alt}"><div class="project-detail-body"><p class="eyebrow">${p.tag}</p><h2>${p.title}</h2><p>${p.detail}</p><div class="project-detail-facts"><span><small>LOCATION</small>${p.location}</span><span><small>STATUS</small>${p.status}</span></div>${p.note ? `<p>${p.note}</p>` : ''}<div class="project-detail-actions">${p.support==='eye'?'<a class="button red" href="#give">Support the current eye-care programme →</a>':'<a class="button red" href="mailto:info@medewell.or.tz">Contact Medewell →</a>'}</div></div>`;if(!$('#projectDialog').open)$('#projectDialog').showModal()}
function medRoute(){const hash=location.hash,project=hash==='#projects'||hash.startsWith('#projects/');$('#home').hidden=project;$('#projectsPage').hidden=!project;$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false');if(project){if(hash.startsWith('#projects/'))openProject(hash.split('/')[1]);else if($('#projectDialog').open)$('#projectDialog').close();if(!hash.startsWith('#projects/'))window.scrollTo({top:0,behavior:'instant'});}else{if($('#projectDialog').open)$('#projectDialog').close();if(hash&&hash!=='#home'){const target=document.querySelector(hash);if(target)setTimeout(()=>target.scrollIntoView({behavior:'instant',block:'start'}),0)}else if(hash==='#home')window.scrollTo({top:0,behavior:'instant'});}document.querySelectorAll('header nav a').forEach(a=>{if(a.getAttribute('href')==='#projects'&&project)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}$('#projectDialog .close').onclick=()=>{if(location.hash.startsWith('#projects/'))location.hash='projects';else $('#projectDialog').close()};$('#projectDialog').addEventListener('cancel',()=>{if(location.hash.startsWith('#projects/'))location.hash='projects'});window.addEventListener('hashchange',medRoute);medRoute();
$('#projectDialog').addEventListener('close',()=>{if(location.hash.startsWith('#projects/'))location.hash='projects'});


if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('arrived');
      reveal.unobserve(target);
    });
  }, { threshold: 0.08 });

  $$('.section-head, .project-intro-layout, .purpose > *, .giving > *, .booking > *, .clinician-card')
    .forEach(element => reveal.observe(element));
}
