const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
function tags(items){const wrap=el('div','tags');items.forEach(s=>wrap.append(el('span','tag',s)));return wrap}
function cards(id,items){const root=document.getElementById(id+'-cards');items.forEach(item=>{const d=el('details');const s=el('summary');const img=el('img','pixel');img.src='./assets/icons/'+item.icon+'.svg';img.alt='';const label=el('div');label.append(el('div','cardname',item.name),el('div','muted',item.title),el('div','muted',item.dates));s.append(img,label);d.append(s);const body=el('div','detail');if(item.skills.length)body.append(tags(item.skills));const ul=el('ul');item.highlights.forEach(h=>ul.append(el('li','',h)));body.append(ul);d.append(body);root.append(d)})}
fetch('./data/portfolio.json').then(r=>{if(!r.ok)throw Error('Unable to load portfolio data');return r.json()}).then(d=>{['name','headline','summary'].forEach(k=>document.getElementById(k).textContent=d.profile[k]);document.getElementById('contact').href='mailto:'+d.profile.email;document.getElementById('linkedin').href=d.profile.linkedin;['experience','projects','education'].forEach(k=>cards(k,d[k]));Object.entries(d.skills).forEach(([k,v])=>{const g=el('div','skillgroup');g.append(el('strong','',k),tags(v));document.getElementById('skill-list').append(g)})}).catch(()=>{document.getElementById('summary').textContent='Portfolio data could not be loaded. Please try again.'});// Motion is opt-in for visitors who prefer reduced motion.
const heroImage=document.getElementById('hero-image');
const motionToggle=document.getElementById('motion-toggle');
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let playing=false, animationPath='./assets/animations/office-cafe.gif', posterPath='./assets/animations/office-cafe-poster.png';
function setMotion(on){playing=on;heroImage.src=on?animationPath:posterPath;motionToggle.textContent=on?'Pause animation':'Play animation';motionToggle.setAttribute('aria-pressed',String(on));}
motionToggle.hidden=false;setMotion(!motionPreference.matches);
motionToggle.addEventListener('click',()=>setMotion(!playing));
motionPreference.addEventListener('change',e=>setMotion(!e.matches));
fetch('./data/portfolio.json').then(r=>{if(!r.ok)throw Error('data');return r.json()}).then(d=>{if(d.profile.animation)animationPath='./'+d.profile.animation.replace(/^\.\//,'');if(d.profile.poster)posterPath='./'+d.profile.poster.replace(/^\.\//,'');setMotion(playing);}).catch(()=>{});
