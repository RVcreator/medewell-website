const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const camps={weekly:{tag:'WEEKLY EYE CARE',title:'A Friday that can<br><em>make a difference.</em>',image:'medewell/eye-theatre-entrance.webp',alt:'Entrance to the Medewell eye theatre',label:'MEDEWELL · KIBAHA',body:'Medewell offers free minor and cataract surgery sessions on Tuesdays and Fridays, for patients identified through screening.',extra:'<div class="day-badges"><span>Tuesday</span><span>Friday</span></div>',note:'Confirm the current schedule, eligibility and screening arrangements with reception before travelling.'},outreach:{tag:'WIPAHS & MEDEWELL',title:'Care that travels.<br><em>Beyond the hospital.</em>',image:'camp.png',alt:'WIPAHS eye care programme community photograph',label:'COMMUNITY EYE CARE',body:'WIPAHS and Medewell organise eye camps in Kibaha and remote villages, providing screenings, medication and surgery support to underserved communities.',extra:'',note:'Contact the team for confirmed outreach locations and dates.'},partners:{tag:'PARTNER ARCHIVE · 2023',title:'Working together.<br><em>Reaching Singida.</em>',image:'hospital.jpg',alt:'Medewell facility photograph, illustrating the partner organisation',label:'MEDEWELL HOSPITAL',body:'On 28 October 2023, Mo Dewji Foundation announced a Medewell partnership for a free Singida eye camp planned for 2–4 November 2023, including screening, glasses, medication and surgery.',extra:'',note:''}};
function showCamp(key,focus=false){const c=camps[key];$$('[data-camp]').forEach(b=>{const on=b.dataset.camp===key;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});$('#campPanel').setAttribute('aria-labelledby','tab-'+key);$('#campPanel').innerHTML=`<div class="camp-layout"><div class="camp-image"><img src="assets/${c.image}" alt="${c.alt}"><span>${c.label}</span></div><div class="camp-info"><p class="eyebrow">${c.tag}</p><h3>${c.title}</h3><p>${c.body}</p>${c.extra}<div class="camp-actions"><a class="textlink" href="tel:+255765677599">Call to enquire →</a><a class="textlink" href="#give">Support this work →</a></div>${c.note ? `<p class="camp-disclaimer">${c.note}</p>` : ''}</div></div>`}showCamp('weekly');$$('[data-camp]').forEach((b,i)=>{b.onclick=()=>showCamp(b.dataset.camp);b.onkeydown=e=>{let next;if(e.key==='ArrowRight')next=(i+1)%3;if(e.key==='ArrowLeft')next=(i+2)%3;if(next!==undefined){e.preventDefault();showCamp($$('[data-camp]')[next].dataset.camp,true)}}});
const services = [
  {
    "id": "eye",
    "name": "Eye services",
    "tags": "ophthalmology optometry cataract vision",
    "description": "Eye assessments and treatment from the ophthalmology and optometry teams. Medewell also runs free camps for minor eye surgery and cataract surgery.",
    "image": "medewell/eye-theatre-entrance.webp"
  },
  {
    "id": "general",
    "name": "Outpatient care (OPD)",
    "tags": "general doctor consultation",
    "description": "Consultations, diagnostic tests and minor treatments for patients who can go home the same day.",
    "image": "medewell/outpatient.webp"
  },
  {
    "id": "inpatient",
    "name": "Inpatient care (IPD)",
    "tags": "overnight admission ward",
    "description": "Round-the-clock nursing and clinical care for patients admitted for treatment, surgery or observation.",
    "image": "medewell/inpatient-ward.webp"
  },
  {
    "id": "maternity",
    "name": "Mother and Child Care",
    "tags": "rch gyn antenatal pregnancy delivery reproductive child",
    "description": "Gynaecology consultations, antenatal and postnatal care, family planning, childbirth care and consultations for children under five.",
    "image": "mother.png"
  },
  {
    "id": "surgery",
    "name": "Operating theatre",
    "tags": "surgery surgical operation",
    "description": "Facilities for emergency procedures, scheduled operations and day surgery.",
    "image": "medewell/operating-room.webp"
  },
  {
    "id": "pharmacy",
    "name": "Pharmacy",
    "tags": "medicine medication",
    "description": "Dispenses medicines to outpatients and supports the hospital wards and operating theatre.",
    "image": "medewell/pharmacy-shelves.webp"
  },
  {
    "id": "radiology",
    "name": "Radiology",
    "tags": "diagnostic imaging x-ray ultrasound",
    "description": "Diagnostic imaging, including X-ray and ultrasound, to support clinical and surgical care.",
    "image": "medewell/x-ray.webp"
  },
  {
    "id": "lab",
    "name": "Laboratory",
    "tags": "testing samples diagnostics",
    "description": "Analyses samples to help clinicians diagnose conditions, monitor health and guide treatment.",
    "image": "medewell/laboratory.webp"
  },
  {
    "id": "paediatrics",
    "name": "Paediatrics",
    "tags": "children pediatric child",
    "description": "Paediatric consultations for children. Contact reception for clinic times.",
    "image": "medewell/paediatric-camp.webp"
  },
  {
    "id": "ent",
    "name": "Ear, nose and throat (ENT)",
    "tags": "hearing nose throat ear",
    "description": "Specialist consultations for ear, nose and throat concerns.",
    "image": "medewell/outpatient.webp",
    "imageCaption": "Medewell outpatient area"
  },
  {
    "id": "urology",
    "name": "Urology",
    "tags": "urinary specialist",
    "description": "Specialist consultations for urinary and related concerns.",
    "image": "medewell/david-mgaya.webp"
  }
];
function renderServices() {
  const query = $('#serviceSearch').value.trim().toLowerCase();
  const matches = services.filter(service => (service.name + ' ' + service.tags).toLowerCase().includes(query));
  $('#serviceGrid').innerHTML = matches.map(service => `<article class="service-card">
    ${service.image ? `<img class="service-photo" src="assets/${service.image}" alt="" loading="lazy">` : ''}
    ${service.imageCaption ? `<small>${service.imageCaption}</small>` : ''}
    <h3>${service.name}</h3><p>${service.description}</p>
    <a class="link-button" href="#service-${service.id}" aria-label="Learn more about ${service.name}">Learn more <span aria-hidden="true">→</span></a>
  </article>`).join('');
  $('#serviceEmpty').hidden = matches.length > 0;
}
$('#serviceSearch').oninput = renderServices;
renderServices();

const serviceDetails = {
  "eye": "The ophthalmology and optometry teams assess vision and eye health. Medewell also runs free camps for minor eye procedures and cataract surgery. Patients are identified through screening. Contact the hospital for current session details.",
  "general": "Outpatient care brings together medical consultations, nursing support, diagnostic testing and minor treatments that do not require an overnight stay. The team can advise if you need further tests, specialist care or admission.",
  "inpatient": "Patients who need ongoing treatment or observation can be admitted for round-the-clock nursing and clinical care. This includes patients recovering after surgery or needing closer monitoring.",
  "maternity": "The team supports women and families before, during and after childbirth. Services include gynaecology consultations, antenatal and postnatal clinics, labour and delivery care, family planning and consultations for children under five.",
  "surgery": "The operating theatre supports emergency operations, scheduled procedures and day surgery. The hospital can advise on the surgical consultation and what to expect before and after a procedure.",
  "pharmacy": "The pharmacy dispenses medicines for outpatients and supplies the hospital wards and operating theatre. Contact the hospital to ask about a prescription or medicine availability.",
  "radiology": "X-ray and ultrasound help the clinical team investigate symptoms and plan medical or surgical treatment. Ask the hospital which imaging service is appropriate for your referral.",
  "lab": "The on-site laboratory tests samples such as blood, urine and stool. Results help the clinical team investigate illness, monitor organ function and guide treatment. Contact the hospital to ask which tests are available and whether you need to prepare beforehand.",
  "paediatrics": "Medewell offers consultations for children, including under-five care through its reproductive and child health services. Contact the hospital for clinic times and information about paediatric outreach.",
  "ent": "Specialist consultations are available for ear, nose and throat concerns. Contact reception to confirm when the ENT clinic is running and what to bring to your consultation.",
  "urology": "Urology provides specialist consultations for urinary concerns. Contact reception to confirm clinic times and any referral requirements.",
  "blood": "If you would like to give blood, contact Medewell Hospital to ask about planned donation drives, where to go and what to bring. The hospital team can advise on eligibility and the arrangements for the next drive."
};
const serviceDialog = $('#serviceDialog');

function syncServiceDetails() {
  const hash = location.hash;
  const serviceId = hash.startsWith('#service-') ? hash.slice(9) : '';
  const service = services.find(item => item.id === serviceId);
  if (!service && serviceId !== 'blood') {
    if (serviceDialog.open) serviceDialog.close();
    return;
  }
  $('#service-detail-title').textContent = service ? service.name : 'Blood donations';
  $('#service-detail-copy').textContent = serviceDetails[serviceId];
  if (!serviceDialog.open) serviceDialog.showModal();
}

window.addEventListener('hashchange', syncServiceDetails);
serviceDialog.addEventListener('close', () => {
  if (location.hash.startsWith('#service-')) location.hash = 'services';
});
syncServiceDetails();

$$('[data-photo]').forEach(b=>b.onclick=()=>{$('#photoLarge').src='assets/'+b.dataset.photo;$('#photoLarge').alt=b.dataset.caption;$('#photoCaption').textContent=b.dataset.caption;$('#photoDialog').showModal()});$$('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));$('.menu').onclick=()=>{const open=$('nav').classList.toggle('open');$('.menu').setAttribute('aria-expanded',String(open))};$$('nav a').forEach(a=>a.onclick=()=>{$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')});

// Published, editable statistics. Animation never creates additional activity.
const impactSlides=[{metrics:[{value:12347,suffix:'+',label:'Eye patients'},{value:67623,suffix:'+',label:'Patients treated'},{value:200,suffix:'',label:'WIPAHS programme surgeries per month'}]},{metrics:[{value:2,suffix:'',label:'Eye surgery sessions each week'},{value:30,suffix:'+',label:'Years of eye-care partnership'},{value:2005,suffix:'',label:'Registered as an NGO',year:true}]}];
let impactIndex=0,impactAnimation=0;
const impactReduced=window.matchMedia('(prefers-reduced-motion: reduce)');
function drawImpact(index,animate=true){impactIndex=(index+impactSlides.length)%impactSlides.length;const slide=impactSlides[impactIndex],version=++impactAnimation;$('#impactMetrics').innerHTML=slide.metrics.map(m=>`<article class="impact-metric"><strong aria-hidden="true" data-impact-value>${m.year?m.value:(animate&&!impactReduced.matches?'0':m.value.toLocaleString())}${m.suffix}</strong><h3><span class="sr-only">${m.year?m.value:m.value.toLocaleString()}${m.suffix} </span>${m.label}</h3></article>`).join('');$$('[data-impact-page]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.impactPage)===impactIndex)));if(!animate||impactReduced.matches)return;const nodes=$$('[data-impact-value]'),start=performance.now();function frame(now){if(version!==impactAnimation)return;const progress=Math.min(1,(now-start)/1700),eased=1-Math.pow(1-progress,3);nodes.forEach((node,i)=>{const m=slide.metrics[i];node.textContent=(m.year?String(m.value):Math.round(m.value*eased).toLocaleString())+m.suffix});if(progress<1)requestAnimationFrame(frame)}requestAnimationFrame(frame)}
$('[data-impact-page]').forEach(button => {
  button.onclick = () => drawImpact(Number(button.dataset.impactPage));
});
const impactObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    impactObserver.disconnect();
    drawImpact(impactIndex);
  }
}, { threshold: .25 });
impactObserver.observe($('#impact'));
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
let projectFilter='all';function renderProjects(filter='all'){projectFilter=filter;const list=medProjects.filter(p=>filter==='all'||p.category===filter);$('#projectCount').textContent=list.length + ' projects and programmes';$$('[data-project-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.projectFilter===filter)));$('#projectsGrid').innerHTML=list.map((p,i)=>`<article class="project-card ${i===0&&filter==='all'?'featured':''}"><div class="project-card-media"><img src="assets/${p.image}" alt="${p.alt}" loading="lazy"><span class="project-status ${p.category==='archive'?'archive':''}">${p.status}</span></div><div class="project-card-body"><div class="project-meta"><span>${p.tag}</span></div><h2>${p.title}</h2><p>${p.summary}</p><div class="project-card-footer"><button data-project-open="${p.id}">Explore project →</button>${p.support==='eye'?'<a href="#give">Donate →</a>':'<a href="mailto:info@medewell.or.tz">Discuss supporting care →</a>'}</div></div></article>`).join('');$$('[data-project-open]').forEach(b=>b.onclick=()=>location.hash='projects/'+b.dataset.projectOpen)}renderProjects();$$('[data-project-filter]').forEach(b=>b.onclick=()=>renderProjects(b.dataset.projectFilter));
function openProject(id){const p=medProjects.find(x=>x.id===id);if(!p)return;$('#projectDetail').innerHTML=`<img class="project-detail-photo" src="assets/${p.image}" alt="${p.alt}"><div class="project-detail-body"><p class="eyebrow">${p.tag}</p><h2>${p.title}</h2><p>${p.detail}</p><div class="project-detail-facts"><span><small>LOCATION</small>${p.location}</span><span><small>STATUS</small>${p.status}</span></div>${p.note ? `<p>${p.note}</p>` : ''}<div class="project-detail-actions">${p.support==='eye'?'<a class="button red" href="#give">Donate to Medewell Hospital →</a>':'<a class="button red" href="mailto:info@medewell.or.tz">Contact Medewell →</a>'}</div></div>`;if(!$('#projectDialog').open)$('#projectDialog').showModal()}
function medRoute(){const hash=location.hash,project=hash==='#projects'||hash.startsWith('#projects/');$('#home').hidden=project;$('#projectsPage').hidden=!project;$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false');if(project){if(hash.startsWith('#projects/'))openProject(hash.split('/')[1]);else if($('#projectDialog').open)$('#projectDialog').close();if(!hash.startsWith('#projects/'))window.scrollTo({top:0,behavior:'instant'});}else{if($('#projectDialog').open)$('#projectDialog').close();if(hash&&hash!=='#home'){const target=document.getElementById(hash.slice(1));if(target)setTimeout(()=>target.scrollIntoView({behavior:'instant',block:'start'}),0)}else if(hash==='#home')window.scrollTo({top:0,behavior:'instant'});}document.querySelectorAll('header nav a').forEach(a=>{if(a.getAttribute('href')==='#projects'&&project)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}$('#projectDialog .close').onclick=()=>{if(location.hash.startsWith('#projects/'))location.hash='projects';else $('#projectDialog').close()};$('#projectDialog').addEventListener('cancel',()=>{if(location.hash.startsWith('#projects/'))location.hash='projects'});window.addEventListener('hashchange',medRoute);medRoute();
$('#projectDialog').addEventListener('close',()=>{if(location.hash.startsWith('#projects/'))location.hash='projects'});


if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('arrived');
      reveal.unobserve(target);
    });
  }, { threshold: 0.08 });

  $$('.section-head, .project-intro-layout, .purpose > *, .giving > *, .clinician-card')
    .forEach(element => reveal.observe(element));
}
