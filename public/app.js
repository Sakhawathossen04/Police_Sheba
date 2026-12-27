'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const root=$('#root'),modal=$('#modal');
function read(k,d){try{return JSON.parse(localStorage.getItem('ps-'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('ps-'+k,JSON.stringify(v))}catch{}}
let en=read('en',false),saved=read('saved',[]),big=read('big',false),contrast=read('contrast',false),motion=read('motion',matchMedia('(prefers-reduced-motion:reduce)').matches),simple=read('simple',false);
let slide=0,paused=motion||simple,clock,step=1,choice='lost',district=0,area=0,topic='',when='',note='',file='',record=null,cat=-1,who=0,query='',picked=null,toastID,caller,mediaFilter='all';
const t=(b,e)=>en?e:b, nameOf=s=>t(s.bn,s.en), num=x=>en?String(x):String(x).replace(/\d/g,n=>'০১২৩৪৫৬৭৮৯'[n]),esc=s=>String(s).replace(/[&<>"']/g,l=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[l]));
const icon=(n,size=21)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(icons[n]||icons.shield)+'</svg>';
const btn=(action,label,cls='',ico='',arg='')=>`<button type="button" class="${cls}" data-action="${action}" data-arg="${arg}">${ico?icon(ico):''}${label}</button>`;
const icoBtn=(action,ico,label,arg='',cls='')=>`<button type="button" class="square ${cls}" data-action="${action}" data-arg="${arg}" aria-label="${esc(label)}" title="${esc(label)}">${icon(ico)}</button>`;
const go=(to,label,cls='',ico='')=>`<a href="#${to}" class="${cls}">${ico?icon(ico):''}${label}</a>`;
const ext=(url,label,cls='')=>`<a href="${url}" target="_blank" rel="noopener noreferrer" class="${cls}">${label}${icon('arrow-up-right',17)}</a>`;
const photo=(n,cl='')=>`<img class="${cl}" src="assets/${n}.webp" alt="${nameOf(photos.find(p=>p.name===n))}">`;
const service=id=>services.find(x=>x.id===id);
const brand=()=>go('home',`<img src="assets/mark.svg" width="43" height="50" alt=""><span>${t('পুলিশ সেবা','Police Services')}<small>${t('বাংলাদেশ','Bangladesh')}</small></span>`,'brand');
const slides=[['assembly','কীভাবে সাহায্য করতে পারি?','How can we help you?','সুরক্ষার প্রতীক','Guardian'],['memorial','সবার জন্য নিরাপদ বাংলাদেশ','A safer Bangladesh for all','জাতীয় স্মৃতিসৌধ, সাভার','National Martyrs’ Memorial, Savar'],['padma','নিরাপদ হোক প্রতিটি যাত্রা','Safety on every journey','পদ্মা সেতু','Padma Bridge'],['minar','নিজের ভাষায় খুঁজুন সেবা','Find help in your language','কেন্দ্রীয় শহীদ মিনার, ঢাকা','Central Shaheed Minar, Dhaka']];
const paths=[['home','হোম','Home','house'],['services','সকল সেবা','All services','layout-grid'],['track','আবেদনের অবস্থা','Track request','scan-search'],['station','থানা খুঁজুন','Find a station','map-pin'],['info','তথ্যকেন্দ্র','Information','book-open'],['contact','যোগাযোগ','Contact','phone']];
function header(page){
 return `<header><div class="utility"><div class="wrap row"><span class="prototype"><i></i>${t('ডেমো • সরকারি ওয়েবসাইট নয়','Design prototype • Unofficial')}</span><div class="row tools">${btn('access',t('সহজ ব্যবহার','Accessibility'),'plain','accessibility')}${btn('lang',t('English','বাংলা'),'plain','languages')}</div></div></div>
 <div class="wrap row navbar">${brand()}<nav aria-label="${t('মূল মেনু','Main menu')}">${paths.slice(0,5).map(([k,b,e])=>go(k,t(b,e),page===k?'active':'')).join('')}</nav>
 <div class="row head-actions">${icoBtn('search','search',t('খুঁজুন','Search'))}${btn('saved',t('আমার সেবা','My services'),'savedbtn','bookmark')}${btn('urgent',t('জরুরি ৯৯৯','SOS 999'),'emergency','phone-call')}${icoBtn('menu','menu',t('মেনু','Menu'))}</div></div></header>`;
}
function footer(){
 return `<footer><div class="wrap"><div class="fgrid"><div>${brand()}<p>${t('নাগরিক সেবা সহজ করার লক্ষ্যে একটি স্বতন্ত্র নকশা। এখানে কোনো আবেদন জমা হয় না।','An independent design for public services. No applications are submitted here.')}</p></div>
 ${[[t('সরাসরি সেবা','Quick links'),['gd','pcc','station','track']],[t('জানুন','Explore'),['about','data','media','contact']],[t('সহযোগিতা','Help'),['faq','privacy','credits','sitemap']]].map(([h,links])=>`<section><h3>${h}</h3>${links.map(k=>go(k,label(k))).join('')}</section>`).join('')}</div>
 <div class="row endline"><span>${t('© ২০২৬ পুলিশ সেবা • শিক্ষামূলক প্রোটোটাইপ','© 2026 Police Services • Student concept')}</span>${btn('feedback',t('মতামত দিন','Feedback'),'plain','message-circle')}${btn('top',t('উপরে ফিরুন','Back to top'),'plain','arrow-up')}</div></div></footer>
 <div class="mobilebar">${paths.slice(0,4).map(([k,b,e,i],n)=>go(k,[t('হোম','Home'),t('সেবা','Services'),t('অবস্থা','Status'),t('থানা','Stations')][n],route()===k?'current':'',i)).join('')}${btn('assistant',t('সহায়তা','Help'),'','messages-square')}</div>
 ${btn('assistant',t('সাহায্য','Help'),'assistant','messages-square')}`;
}
const labels={about:['আমাদের পরিচিতি','About this design'],data:['উন্মুক্ত তথ্য','Open data'],media:['মিডিয়া ও উদ্যোগ','Media & activities'],contact:['যোগাযোগ','Contact'],faq:['সাধারণ প্রশ্ন','Common questions'],privacy:['গোপনীয়তা ও শর্ত','Privacy & terms'],credits:['ছবির স্বীকৃতি','Image credits'],sitemap:['সাইটম্যাপ','Site map'],info:['তথ্যকেন্দ্র','Information'],services:['সকল সেবা','All services'],laws:['আইন ও নীতিমালা','Laws & policies'],guide:['ব্যবহার নির্দেশিকা','How to use'],gallery:['ছবিঘর','Photo gallery'],home:['হোম','Home']};
function label(k){return service(k)?nameOf(service(k)):labels[k]?t(...labels[k]):k}
function searchBox(value='',inline=false){return `<form class="searchbox" data-form="${inline?'filter':'search'}" role="search">${icon('search',24)}<input autocomplete="off" type="search" aria-label="${t('সেবা খুঁজুন','Search services')}" placeholder="${t('কোন সেবা খুঁজছেন?','Type a service or describe your issue')}" value="${esc(value)}" name="q"><button class="primary" aria-label="${t('খুঁজুন','Search')}">${t('খুঁজুন','Search')}${icon('arrow-right',19)}</button><div class="results" hidden></div></form>`}
function tile(n){
 const [ico,b,e,desc,sub]=[
 ['file-pen-line','রিপোর্ট করুন','Make a report','জিডি ও অভিযোগ','GD & complaints'],['file-badge','সনদ ও অনুমতি','Certificates','ক্লিয়ারেন্স ও যাচাই','Permits & checks'],['scan-search','অনুসন্ধান করুন','Inquiries','অবস্থা ও জরিমানা','Status & fines'],['life-buoy','সহায়তা নিন','Get support','সুরক্ষা ও হেল্পলাইন','Safety & helplines'],['layout-grid','সকল সেবা','All services','সেবা তালিকা দেখুন','Browse the list']][n];
 let c=`<span class="tileico"><img src="assets/art0${n+2}.webp" alt="">${icon(ico,31)}</span><span><strong>${t(b,e)}</strong><small>${t(desc,sub)}</small></span>${icon('arrow-up-right',19)}`;
 return n===4?go('services',c,'tile last'):btn('group',c,'tile','',n)
}
function slideText(){
 const copy=[[['কীভাবে সাহায্য','করতে পারি?'],['How can we','help you?']],[['নিরাপদ থাকুন,','সচেতন থাকুন।'],['Stay safe,','stay aware.']],[['নিরাপদ হোক','প্রতিটি যাত্রা।'],['Safe travels','for everyone.']],[['নিজের ভাষায়','খুঁজুন সেবা।'],['Find help in','your language.']]][slide][en?1:0];
 return `<h1><span>${copy[0]}</span> <span>${copy[1]}</span></h1><p>${t('জিডি, ক্লিয়ারেন্স ও জরুরি সহায়তা এক জায়গায়।','Find reports, clearances and emergency help in one place.')}</p>`
}
const atmosphere=k=>`<picture class="sky"><source media="(max-width:760px)" srcset="assets/${k?'small':'mobile'}.webp"><img src="assets/${k?'diary':'horizon'}.webp" alt=""></picture>`;
function hero(){return `<section class="hero" aria-label="${t('সেবা অনুসন্ধান','Service search')}">${atmosphere(false)}<div class="scenes">${slides.map(([n],i)=>i===0?`<div class="scene ${i===slide?'on':''}"></div>`:photo(n,'scene '+(i===slide?'on':''))).join('')}</div>
<div class="wrap hero-inner">
 <button type="button" class="crest" aria-label="${t('থ্রিডি প্রতীক ঘুরিয়ে দেখুন','Rotate 3D emblem')}" title="${t('ঘুরিয়ে দেখুন','Rotate emblem')}" ${slide?'hidden':''}><img src="assets/art01.webp" alt="${t('স্মৃতিসৌধ ও লাল সূর্যখচিত সবুজ ঢাল','Jade shield with a red sun and the National Martyrs’ Memorial')}"></button>
 <div class="kicker"><i></i>${t('নাগরিক সেবা','CITIZEN SERVICES')}</div>
 <div class="herotext">${slideText()}</div>${searchBox()}
 <div class="picks"><span>${t('দ্রুত সেবা','Try')}</span>${['gd','pcc','cyber'].map(k=>go(k,label(k))).join('')}</div>
 <div class="row hero-end"><div class="row slidebar">${icoBtn('slide','chevron-left',t('আগের ছবি','Previous'),'-1')}${slides.map((s,n)=>`<button data-action="scene" data-arg="${n}" aria-label="${t('ছবি ','Scene ')+num(n+1)}" aria-pressed="${slide===n}"><i></i></button>`).join('')}${icoBtn('slide','chevron-right',t('পরের ছবি','Next'),'1')}${icoBtn('pause',paused?'play':'pause',paused?t('চালান','Play'):t('থামান','Pause'))}</div>
 <span class="caption" hidden>${icon('map-pin',16)}<span>${t(...slides[slide].slice(3))}</span></span></div></div></section>`}
function card(s){const liked=saved.includes(s.id);return `<article class="card"><a href="#${s.id}"><span class="sicon">${icon(s.icon,26)}</span><span class="ctext"><strong>${nameOf(s)}</strong><small>${t(s.hint,s.help)}</small></span>${icon('arrow-up-right',19)}</a>${icoBtn('star',liked?'bookmark-check':'bookmark',(liked?t('বাদ দিন','Unsave'):t('সংরক্ষণ','Save'))+' '+nameOf(s),s.id,liked?'liked':'')}</article>`}
function audience(){return `<div class="tabs" role="group" aria-label="${t('সেবাগ্রহীতা','Audience')}">${audiences.map(([b,e],i)=>`<button type="button" data-action="who" data-arg="${i}" aria-pressed="${who===i}">${t(b,e)}</button>`).join('')}</div>`}
function visible(list){let terms=query.toLowerCase().trim().normalize('NFC').split(/\s+/);return list.filter(s=>(!who||s.who.includes(String(who)))&&(cat===-1||cat===s.cat)&&terms.every(w=>words(s).includes(w)))}
function words(s){return [s.bn,s.en,s.hint,s.help,...groups[s.cat],s.id,({gd:'জিডি সাধারণ ডায়েরি হারানো পাওয়া হারিয়েছি মোবাইল ফোন হারিয়ে হারিয়ে lost mobile diary',pcc:'পিসিসি ক্লিয়ারেন্স',station:'থানা পুলিশ ফাঁড়ি',cyber:'বিকাশ ফেসবুক হ্যাক সাইবার crime facebook',hotline:'999 ৯৯৯ sos ফোন',track:'স্ট্যাটাস tracking রেফারেন্স'})[s.id]||''].join(' ').toLowerCase().normalize('NFC')}
function homeCards(){return visible(services).slice(0,6).map(card).join('')}
function home(){return `${hero()}<div class="wrap tiles">${[0,1,2,3,4].map(tile).join('')}</div>
 <section class="wrap popular"><div class="row sectionhead"><h2>${t('জনপ্রিয় সেবা','Popular services')}</h2>${go('services',t('সকল সেবা','All services')+icon('arrow-right',18),'textlink')}</div>${audience()}<div class="cards" id="list">${homeCards()}</div></section>
 <section class="wrap feature"><div class="portrait">${photo('friends')}</div><div class="featuretext"><span class="overline">${icon('users-round',18)}${t('কমিউনিটি পুলিশিং','Community policing')}</span><h2>${t('নিরাপদ এলাকা গড়ি একসাথে','Make your neighbourhood safer')}</h2><p>${t('স্থানীয় থানার সঙ্গে যোগাযোগ করুন। আপনার এলাকার নিরাপত্তা নিয়ে মতামত জানান।','Contact a local police station and share your neighbourhood safety concerns.')}</p>${go('station',t('থানা খুঁজুন','Find a station')+icon('arrow-right',18),'primary')}</div></section>
 <section class="wrap extras"><div class="row sectionhead"><h2>${t('নাগরিক নির্দেশিকা','Citizen guides')}</h2>${go('media',t('সব দেখুন','View all')+icon('arrow-right',18),'textlink')}</div><div class="guides">${stories.slice(0,3).map(story).join('')}</div></section>${hotstrip()}`}
function hotstrip(){return `<section class="hotstrip"><div class="wrap row"><strong>${icon('phone-call')}${t('গুরুত্বপূর্ণ নম্বর','Helplines')}</strong>${numbers.slice(0,3).map(([n,b,e])=>btn('call',`<b>${num(n)}</b> ${t(b,e)}`,'plain','',n)).join('')}${btn('urgent',t('সব নম্বর','All numbers')+icon('chevron-right',16),'plain')}</div></section>`}
function title(k,sub='',pic='parliament'){return `<div class="pagehero ${k==='gd'?'diary':''}">${k==='gd'?atmosphere(true):photo(pic)}<div class="wrap">${k==='gd'?'<img class="diary3" src="assets/art02.webp" alt="">':''}<div class="crumb">${go('home',label('home'))}${icon('chevron-right',15)}${service(k)?go('services',label('services'))+icon('chevron-right',15):''}${label(k)}</div><h1>${label(k)}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`}
function listHTML(){let a=visible(services);return `<div class="row listhead"><h2>${cat<0?label('services'):t(groups[cat][1],groups[cat][2])} <span class="count">${num(a.length)}</span></h2>${btn('reset',t('ফিল্টার মুছুন','Clear filters'),'textlink','rotate-ccw')}</div><div class="cards">${a.map(card).join('')||`<p class="empty">${t('সেবা পাওয়া যায়নি। অন্য শব্দ লিখুন বা ফিল্টার মুছুন।','No matches. Try another keyword or clear the filters.')}</p>`}</div>`}
function directory(){return title('services',t('বিভাগ বা সেবাগ্রহীতা বেছে নিন।','Choose a category or audience.'))+`<div class="wrap layout catalog"><aside class="box side"><h3>${t('সেবার বিভাগ','Service categories')}</h3>${[['grid-2x2','সকল বিভাগ','All categories'],...groups].map(([ic,b,e],i)=>btn('cat',t(b,e),cat===i-1?'selected':'',ic,i-1)).join('')}</aside><div class="directory">${searchBox(query,true)}${audience()}<div id="list" aria-live="polite">${listHTML()}</div></div></div>`}
const options=[['lost','search','কিছু হারিয়েছি','I lost something','মোবাইল, কাগজপত্র বা অন্য জিনিস','A phone, documents or other property'],['found','package-check','কিছু পেয়েছি','I found something','অন্য কারও হারানো জিনিস','Someone else’s lost belongings'],['other','clipboard-pen-line','অন্যান্য ঘটনা','Other incident','অন্য কোনো বিষয়ে তথ্য জানাতে চাই','I need to describe another incident']];
const qs=[
['এখান থেকে কি থানায় জিডি জমা হবে?','Is this an official filing?', 'না। এখানে কেবল নমুনা তৈরি হয়। আসল আবেদন করতে বাংলাদেশ পুলিশের অনলাইন জিডি পোর্টাল ব্যবহার করুন।','No. This creates a sample only. Use the Bangladesh Police Online GD portal to file a real application.'],
['জরুরি বিপদে কী করব?','What if I need urgent help?','এই ফর্মের জন্য অপেক্ষা করবেন না। জরুরি সেবার জন্য ৯৯৯ নম্বরে কল করুন।','Do not wait for this form. Call 999 for emergencies.'],
['আমার তথ্য কোথায় থাকে?','Where is my information stored?','জিডির নমুনা এই ট্যাবের মেমোরিতে থাকে। রিফ্রেশ করলে মুছে যায়। পছন্দের সেবা ও ডিসপ্লে সেটিংস ব্রাউজারে থাকে।','The mock GD is kept in tab memory and clears on refresh. Preferences and bookmarks are stored locally.'],
['আসল আবেদনের অবস্থা কীভাবে জানব?','How can I check an actual application?','যে সরকারি পোর্টালে আবেদন করেছেন সেখানে দেখুন। এই নকশায় কেবল DEMO-1024 এবং আপনার তৈরি নমুনা দেখা যায়।','Visit the issuing portal. Only DEMO-1024 and your current sample work here.'],
['সেবার তালিকায় কিছু না পেলে?','What if the service is missing?','ফিল্টার মুছুন বা ছোট শব্দ দিয়ে খুঁজুন। আরও সাহায্যের জন্য সরকারি যোগাযোগ পাতায় যান।','Reset the filters or search a shorter keyword. Use official contacts for further help.']
];
const faq=(n=qs.length)=>`<section class="faq"><h2>${label('faq')}</h2>${qs.slice(0,n).map(([b,e,a,c])=>`<details><summary>${t(b,e)}${icon('plus',18)}</summary><p>${t(a,c)}</p></details>`).join('')}</section>`;
function gdSide(){return `<aside class="gdside"><section class="box notice"><h3>${icon('clipboard-list',24)}${t('শুরুর আগে','Before you start')}</h3><ul>${[[ 'ঘটনার তারিখ ও স্থান','Date and location'],['জিনিসের ধরন বা ঘটনার বিবরণ','Item or incident details'],['প্রয়োজনে প্রাসঙ্গিক ছবির নমুনা','Sample image, if relevant']].map(x=>`<li>${icon('circle-check',18)}${t(...x)}</li>`).join('')}</ul>${ext(links.gd,t('সরকারি জিডি পোর্টাল','Official GD portal'),'textlink')}</section><section class="box warn">${icon('phone-call',24)}<div><h3>${t('এখনই বিপদে আছেন?','In immediate danger?')}</h3><p>${t('জরুরি সেবার জন্য কল করুন।','Call emergency services.')}</p>${btn('call',num('999')+icon('arrow-up-right',17),'bigcall','','999')}</div></section>${go('station',label('station')+icon('arrow-right',18),'box stationlink','map-pin')}</aside>`}
const divisionSelect=(id,v)=>`<select id="${id}" name="division">${places.map((p,i)=>`<option value="${i}" ${v===i?'selected':''}>${t(p[0],p[1])}</option>`).join('')}</select>`;
function gd(){
 const opt=options.find(o=>o[0]===choice);
 let html='';
 if(step===1)html=`<fieldset><legend>${t('কোন ধরনের জিডি করতে চান?','What would you like to report?')}</legend><p>${t('নিচের একটি বিষয় নির্বাচন করুন।','Choose one of the following.')}</p>${options.map(([id,ic,b,e,desc,sub])=>`<label class="option"><span class="sicon">${icon(ic,24)}</span><span><strong>${t(b,e)}</strong><small>${t(desc,sub)}</small></span><input type="radio" required name="kind" value="${id}" ${choice===id?'checked':''}></label>`).join('')}</fieldset>`;
 else if(step===2)html=`<h2>${t(opt[2],opt[3])}</h2><div class="formgrid"><label>${t('বিভাগ','Division')}${divisionSelect('district',district)}</label><label>${t('ঘটনার তারিখ','Incident date')}<input type="date" required max="${new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Dhaka'})}" name="when" value="${esc(when)}"></label></div><label>${t('ঘটনাস্থল (নমুনা)','Place (example)')}<input name="topic" required maxlength="80" pattern=".*\\S.*" value="${esc(topic)}" placeholder="${t('যেমন, বিশ্ববিদ্যালয় গেট','e.g. University gate')}"></label><label>${t('সংক্ষিপ্ত বিবরণ (নমুনা)','Short description (example)')}<textarea name="note" required maxlength="400" rows="4">${esc(note)}</textarea></label><label>${t('ছবি বা PDF যুক্ত করুন (ঐচ্ছিক, সর্বোচ্চ ৫ এমবি)','Image or PDF (optional, up to 5 MB)')}<input type="file" name="file" accept="image/png,image/jpeg,application/pdf"></label><div id="fileinfo">${file?esc(file)+btn('removefile',t('বাদ দিন','Remove'),'textlink'):''}</div>${btn('sample',t('উদাহরণ দিয়ে পূরণ করুন','Fill with an example'),'textlink','wand-sparkles')}`;
 else if(step===3)html=`<h2>${t('তথ্য মিলিয়ে নিন','Review the details')}</h2><dl>${[[t('ধরন','Type'),t(opt[2],opt[3])],[t('বিভাগ','Division'),t(...places[district])],[t('তারিখ','Date'),num(when)],[t('স্থান','Place'),topic],[t('বিবরণ','Details'),note],[t('সংযুক্তির নাম','Attachment name'),file||'—']].map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl><label class="agree"><input required type="checkbox"> ${t('আমি বুঝেছি এটি শুধু অনুশীলন।','I understand this is a practice run.')}</label>`;
 else html=`<div class="receipt"><span class="sicon">${icon('check-check',34)}</span><h2>${t('নমুনা তৈরি হয়েছে','Sample created')}</h2><p>${t('থানায় পাঠানো হয়নি। এটি বৈধ জিডি নম্বর নয়।','Nothing was sent. This is not a valid police reference.')}</p><b>${record}</b>${btn('copy',t('কপি করুন','Copy'),'plain','copy')}<div class="actions">${go('track',label('track'),'primary')}${btn('restart',t('নতুন নমুনা','Start over'),'outline','rotate-ccw')}</div></div>`;
 return title('gd',t('ঘটনার তথ্য ধাপে ধাপে গুছিয়ে নিন।','Prepare your incident details step by step.'),'memorial')+`<div class="wrap layout gd"><div><form class="box wizard" data-form="wizard"><ol class="steps">${[[ 'ঘটনার ধরন','Incident type'],['বিস্তারিত তথ্য','Details'],['পর্যালোচনা','Review']].map(([b,e],i)=>`<li class="${step>=i+1?'done':''}" ${step===i+1?'aria-current="step"':''}><b>${step>i+1?icon('check',17):num(i+1)}</b>${t(b,e)}</li>`).join('')}</ol>
 <div class="alert">${icon('info',20)}${t('এটি একটি ডেমো। আসল ব্যক্তিগত তথ্য ব্যবহার করবেন না।','This is a demo. Do not use real personal data.')}</div>${html}
 ${step<4?`<div class="actions">${step>1?btn('back',t('পেছনে','Back'),'outline','arrow-left'):go('services',t('সেবায় ফিরুন','All services'),'textlink','arrow-left')}<button class="primary">${step===3?t('নমুনা তৈরি করুন','Create sample'):t('পরবর্তী ধাপ','Continue')}${icon('arrow-right',18)}</button></div>`:''}</form>${faq(3)}</div>${gdSide()}</div>`;
}
function stations(){return title('station',t('আট বিভাগের নির্বাচিত থানার নমুনা তালিকা।','A sample directory covering eight divisions.'),'hq')+`<div class="wrap content"><div class="box"><label>${t('বিভাগ বেছে নিন','Select division')}${divisionSelect('area',area)}</label><div class="guides two">${[2,4].map(i=>`<div class="location"><span class="sicon">${icon('map-pin')}</span><h3>${t(places[area][i]+' থানা',places[area][i+1]+' Police Station')}</h3>${ext('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(places[area][i+1]+' Police Station Bangladesh'),t('মানচিত্রে খুঁজুন','Search on map'),'textlink')}</div>`).join('')}</div><p>${t('নিকটতম থানা বা সীমানা নিশ্চিত করতে পুলিশের সঙ্গে যোগাযোগ করুন।','Confirm jurisdiction and the closest station with the police.')}</p>${ext(links.contact,t('সরকারি যোগাযোগ','Official contacts'),'textlink')}</div></div>`}
function tracker(){return title('track',t('শুধু ডেমো রেফারেন্স ব্যবহার করুন।','Use a sample reference only.'))+`<div class="wrap content"><form data-form="track" class="box"><label>${t('নমুনা রেফারেন্স','Sample reference')}<input required name="code" maxlength="32" value="${record||'DEMO-1024'}"></label><button class="primary">${icon('scan-search')}${t('অবস্থা দেখুন','Check status')}</button><div id="progress" aria-live="polite"></div><p>${t('আসল আবেদনের জন্য সংশ্লিষ্ট সরকারি পোর্টাল ব্যবহার করুন।','For an actual application, use the relevant official portal.')}</p><div class="actions">${ext(links.gd,label('gd'),'textlink')}${ext(links.pcc,label('pcc'),'textlink')}</div></form></div>`}
const stories=[
 ['dusk','road','নিরাপদ সড়কযাত্রা','Road safety','ভ্রমণ','Travel','যাত্রার আগে রাস্তা ও আবহাওয়ার তথ্য দেখুন। জরুরি নম্বর হাতের কাছে রাখুন।','Check travel conditions and weather before leaving. Keep emergency contacts handy.'],
 ['campus','campus','ক্যাম্পাসে সচেতনতা','Safer campuses','শিক্ষার্থী','Students','শিক্ষার্থীদের সঙ্গে মিলে স্থানীয় থানার যোগাযোগ ও জরুরি সহায়তার পথগুলো নিয়ে আলোচনা করুন।','Discuss local contacts and emergency channels with fellow students.'],
 ['palace','tourist','ভ্রমণে সহায়তা','Help for visitors','পর্যটন','Tourism','গন্তব্যের থানা ও জরুরি যোগাযোগ আগে খুঁজে নিন। জিনিস হারালে সময় ও স্থান নোট করুন।','Find local contacts before you travel. If you lose something, note where and when.'],
 ['neighbours','community','পাড়ার নিরাপত্তা','Neighbourhood safety','উদ্যোগ','Initiatives','স্থানীয় থানার সঙ্গে যোগাযোগের সময় বিষয়টি সংক্ষেপে জানান। অন্যের ছবি প্রকাশ এড়িয়ে চলুন।','Summarise your concern to the station. Avoid publicly sharing photos of others.'],
 ['officers','event','নিরাপদ আয়োজন','Planning an event','উদ্যোগ','Initiatives','আয়োজক দলকে সঙ্গে নিয়ে অতিথি সংখ্যা ও প্রবেশপথের তথ্য গুছিয়ে নিন।','Prepare attendance and entrance details with the organisers.']];
function story(s){return btn('article',photo(s[0])+`<span><small>${t(s[4],s[5])}</small><strong>${t(s[2],s[3])}${icon('arrow-up-right',19)}</strong></span>`,'story','',stories.indexOf(s))}
function detail(s){
 let g=groups[s.cat],next=s.target,related=services.filter(x=>x.cat===s.cat&&x.id!==s.id).slice(0,3);
 let action=next==='pcc'?ext(links.pcc,t('সরকারি ক্লিয়ারেন্স পোর্টাল','Official clearance portal'),'primary'):next==='contact'?ext(links.contact,t('সরকারি যোগাযোগ','Official contacts'),'primary'):['station','gd'].includes(next)?btn('proceed',label(next)+icon('arrow-right',18),'primary','',s.id):btn(next,t('দেখুন','Open')+icon('arrow-right',18),'primary');
 return title(s.id,t(g[1],g[2]),['neighbours','parliament','assembly','padma','hq','campus','memorial'][s.cat])+`<div class="wrap content"><section class="box detail"><span class="sicon">${icon(s.icon,30)}</span><h2>${t('যেভাবে এগোবেন','How to proceed')}</h2><p>${t(s.hint,s.help)}</p><p>${t('এই সেবার বর্তমান শর্ত ও কাগজপত্র সংশ্লিষ্ট দপ্তরে নিশ্চিত করুন। এখানে কোনো নথি বা অর্থ নেওয়া হয় না।','Confirm current requirements with the responsible office. This site accepts neither documents nor payments.')}</p><div class="actions">${action}${btn('star',saved.includes(s.id)?t('বাদ দিন','Unsave'):t('সংরক্ষণ','Save'),'outline','bookmark',s.id)}</div></section><h2>${t('সম্পর্কিত সেবা','Related services')}</h2><div class="cards">${related.map(card).join('')}</div></div>`;
}
function info(k){
 let list={
 info:['about','media','data','gallery','laws','guide','faq','privacy','credits','contact','sitemap'],
 sitemap:[...Object.keys(labels).filter(x=>x!=='sitemap'),...services.map(x=>x.id)]
 };
 const cards=arr=>`<div class="guides">${arr.map(x=>go(x,label(x)+icon('arrow-right'),'box stationlink')).join('')}</div>`;
 let text='';
 if(list[k])text=cards(list[k]);
 if(k==='faq')text=faq();
 if(k==='media')text=`<div class="tabs">${[['all','সব','All'],['guides','নির্দেশিকা','Guides'],['events','উদ্যোগ','Activities']].map(([id,b,e])=>btn('filterstory',t(b,e),mediaFilter===id?'selected':'','',id)).join('')}</div><div class="guides">${stories.filter((s,i)=>mediaFilter==='all'||(mediaFilter==='events'?i>=3:i<3)).map(story).join('')}</div>`+go('gallery',label('gallery'),'outline','images');
 if(['gallery','credits'].includes(k))text=`<div class="guides">${photos.map((p,i)=>`<article class="photo-credit">${btn('photo',photo(p.name),'','',''+i)}<strong>${nameOf(p)}</strong><div>${ext(p.url,p.author)} · ${ext(p.terms,p.license)}</div></article>`).join('')}</div><p>${t('ওয়েবের জন্য আকার ও ফরম্যাট পরিবর্তিত। ছবির ব্যবহার কোনো সমর্থন বোঝায় না।','Photos resized and converted for web use. No endorsement implied.')}</p>`;
 if(k==='contact')text=`<div class="box detail"><h2>${t('বাংলাদেশ পুলিশ সদর দপ্তর','Bangladesh Police headquarters')}</h2><p>${t('৬, ফিনিক্স রোড, ফুলবাড়িয়া, ঢাকা ১০০০','6 Phoenix Road, Fulbaria, Dhaka 1000')}</p>${ext(links.contact,t('দপ্তরের যোগাযোগ দেখুন','Official contacts'),'primary')}</div>`+phoneList();
 if(k==='data')text=`<div class="box detail"><h2>${t('এই সাইটের সেবা তালিকা','This site’s catalogue')}</h2><p>${t('বিভাগভিত্তিক সেবার সংখ্যা। সরকারি অপরাধের পরিসংখ্যান এখানে নেই।','Service counts on this prototype. These are not crime statistics.')}</p>${groups.map(([ic,b,e],i)=>`<div class="stat"><span>${t(b,e)}</span><meter min="0" max="8" value="${services.filter(x=>x.cat===i).length}"></meter><b>${num(services.filter(x=>x.cat===i).length)}</b></div>`).join('')}<div class="actions">${btn('csv',t('CSV নিন','Export CSV'),'primary','download')}${ext(links.data,t('জাতীয় ডেটা পোর্টাল','National data portal'),'textlink')}</div></div>`;
 const prose={
 about:[t('পুলিশ সেবা একটি শিক্ষামূলক নকশা। নাগরিকেরা কীভাবে সহজে সেবা খুঁজতে ও অনলাইন জিডির প্রস্তুতি নিতে পারেন, তা দেখানো হয়েছে।','Police Services is a design study of how citizens could find services and prepare a general diary entry.'),ext(links.police,t('বাংলাদেশ পুলিশ','Bangladesh Police'),'primary')],
 laws:[t('আইনের হালনাগাদ পাঠ সরকারি আইনভান্ডারে দেখুন। কোনো বিষয়ে সিদ্ধান্ত নেওয়ার আগে সংশ্লিষ্ট দপ্তরের নির্দেশনা নিন।','Read current laws on the government legislation site and check requirements with the relevant office.'),ext(links.laws,t('বাংলাদেশের আইন','Laws of Bangladesh'),'primary')],
 guide:[t('সেবার নাম লিখুন, ফলাফল থেকে একটি সেবা খুলুন। বুকমার্ক চিহ্নে চাপলে সেবাটি “আমার সেবা” তালিকায় পাবেন। মেনু থেকে ভাষা ও প্রদর্শন বদলাতে পারেন।','Type a service name, open a result and bookmark it for later in My services. Use the menu to change language and display.'),btn('access',label('accessible'),'outline','accessibility')],
 privacy:[qs[2][2+Number(en)]+' '+t('সংযুক্তির শুধু নাম দেখানো হয়। বাইরের লিংক খুললে সেই সাইটের নীতি প্রযোজ্য। এটি অনুমোদিত সরকারি সেবা নয়।','Only the attachment name is used. External sites have their own policies. This is not an authorised government service.'),btn('clear',t('ডেমো ও পছন্দ মুছুন','Clear demo and preferences'),'outline','trash-2')]
 };
 if(prose[k])text=`<section class="box detail"><p>${prose[k][0]}</p>${prose[k][1]}</section>`;
 return title(k,'',k==='contact'?'hq':k==='about'?'officers':'minar')+`<div class="wrap content">${text}</div>`;
}
function phoneList(){return `<div class="phones">${numbers.map(([n,b,e])=>btn('call',`<span>${t(b,e)}</span><b>${num(n)}</b>${icon('phone',17)}`,'','',n)).join('')}</div>${ext(links.hotline,t('সরকারি নম্বর তালিকা','Official hotline list'),'textlink')}`}
function popup(h,body,cl=''){
 if(!modal.open)caller=document.activeElement;
 modal.className=cl;modal.innerHTML=`<div class="row modhead"><h2 id="dialog-title">${h}</h2>${icoBtn('close','x',t('বন্ধ করুন','Close'))}</div><div class="modbody">${body}</div>`;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;modal.querySelector('input[type=search], .modhead button:last-child').focus();
}
function close(){if(modal.open)modal.close()}
modal.addEventListener('close',()=>{if(caller?.isConnected)caller.focus({preventScroll:true})});
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
function toast(s){$('#status').innerText=s;clearTimeout(toastID);toastID=setTimeout(()=>$('#status').innerText='',2900)}
const route=()=>location.hash.slice(1).split('?')[0]||'home';
const setPath=k=>{close();if(route()===k)render();else location.hash=k};
function changeScene(n){
 slide=(n+slides.length)%slides.length;
 if(!$('.hero'))return;
 $$('.scene').forEach((x,i)=>x.classList.toggle('on',i===slide));
 $$('.slidebar [data-action=scene]').forEach((b,i)=>b.setAttribute('aria-pressed',i===slide));
 $('.crest').hidden=slide!==0;$('.herotext').innerHTML=slideText();$('.caption span').textContent=t(...slides[slide].slice(3))
}
// Blender turntable frames load only after direct interaction.
function wireTurn(){
 const button=$('.crest'),target=button.querySelector('img'),frames=new Map();let pos=0,to=0,raf=0,last=0;
 function resolve(i){
   if(!frames.has(i)){const im=new Image();im.src=i?'assets/spin/turn-'+String(i).padStart(2,'0')+'.webp':'assets/art01.webp';frames.set(i,im)}
   return frames.get(i)
 }
 function run(t){
   if(!button.isConnected||button.hidden){raf=0;return}
   const inc=motion?to-pos:Math.sign(to-pos),n=pos+inc,asset=resolve(n);
   if(!motion)for(let i=1;i<=5 && i<Math.abs(to-pos);i++)resolve(n+i*inc);
   if(t-last>35 && asset.complete){if(asset.naturalWidth)target.src=asset.src;pos=n;last=t}
   raf=pos!==to?requestAnimationFrame(run):0
 }
 function show(n){to=n;if(!raf)raf=requestAnimationFrame(run)}
 button.addEventListener('click',()=>{show(to===30?0:30)});
 button.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||motion)return;const r=button.getBoundingClientRect();
   show(Math.round(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*30))
 });
 button.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!motion)show(0)})
}
function startClock(){clearInterval(clock);if(!paused&&route()==='home')clock=setInterval(()=>{if(!document.hidden&&!modal.open&&!$('.hero:focus-within')&&!$('.hero:hover'))changeScene(slide+1)},17500)}
function prefs(){
 document.documentElement.lang=en?'en':'bn';document.body.className=[big?'big':'',contrast?'contrast':'',motion?'reduce':'',simple?'simple':''].join(' ');
}
function render(top=true){
 close();prefs();let k=route();
 if(!labels[k]&&!service(k))k='home';
 if(k!=='services'){cat=-1;query=''}
 document.title=label(k)+' · '+t('পুলিশ সেবা | ডেমো','Police Services | Demo');
 let html=k==='home'?home():k==='services'?directory():k==='gd'?gd():k==='station'?stations():k==='track'?tracker():service(k)?detail(service(k)):info(k);
 root.innerHTML=header(k)+`<main id="main" tabindex="-1">${html}</main>`+footer();
 if(k==='home')wireTurn();$('#skip').textContent=t('মূল অংশে যান','Skip to content');startClock();
 if(top){window.scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true})}
}
function menuLink(k){return go(k,label(k)+icon('chevron-right',18),'mlink',service(k)?.icon||paths.find(p=>p[0]===k)?.[3]||'arrow-up-right')}
function access(){popup(t('সহজ ব্যবহার','Accessibility'),[['big',big,'বড় লেখা','Larger text'],['contrast',contrast,'বেশি কনট্রাস্ট','High contrast'],['motion',motion,'অ্যানিমেশন কমান','Reduce motion'],['simple',simple,'ছবি ছাড়া হালকা মোড','Text-only mode']].map(([id,v,b,e])=>`<label class="toggle">${t(b,e)}<input type="checkbox" data-pref="${id}" ${v?'checked':''}></label>`).join('')+btn('apply',t('পরিবর্তন প্রয়োগ করুন','Apply changes'),'primary','check'))}
function clearGD(){step=1;record=null;choice='lost';district=0;topic=when=note=file=''}
function collect(){if(step===2&&$('.wizard')){let f=new FormData($('.wizard'));topic=f.get('topic')||'';when=f.get('when')||'';note=f.get('note')||'';district=Number(f.get('division'))}}
function suggest(f){
 let q=f.q.value.trim().toLowerCase().normalize('NFC');let found=services.filter(s=>q.split(/\s+/).every(w=>words(s).includes(w))).slice(0,5);
 let x=f.querySelector('.results');x.innerHTML=found.map(s=>menuLink(s.id)).join('')||`<p>${t('মিল পাওয়া যায়নি। অন্য শব্দ লিখুন।','No matches. Try another term.')}</p>`;x.hidden=!q;
}
document.addEventListener('input',e=>{
 const f=e.target.form;if(!f)return;
 if(f.dataset.form==='filter'){query=f.q.value;$('#list').innerHTML=listHTML()}
 if(f.dataset.form==='search')suggest(f);
 if(f.dataset.form==='wizard')collect();
});
document.addEventListener('change',e=>{
 let x=e.target;if(x.id==='area'){area=Number(x.value);render(false);$('#area').focus()}
 if(x.name==='kind')choice=x.value;
 if(x.name==='file'){let f=x.files[0];if(!f)return;
  if(f.size>5*1024*1024||!['image/png','image/jpeg','application/pdf'].includes(f.type)){x.value='';file='';$('#fileinfo').textContent=t('৫ এমবির মধ্যে JPG, PNG বা PDF দিন।','Select a JPG, PNG or PDF up to 5 MB.');return}
  file=f.name;$('#fileinfo').innerHTML=esc(file)+btn('removefile',t('বাদ দিন','Remove'),'textlink');
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')$$('.results').forEach(x=>x.hidden=true);
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&!modal.open){e.preventDefault();$('[data-action=search]').click()}
});
document.addEventListener('click',async e=>{
 const a=e.target.closest('a'),b=e.target.closest('button[data-action]');
 if(!e.target.closest('.searchbox'))$$('.results').forEach(x=>x.hidden=true);
 if(a){if(a.id==='skip'){e.preventDefault();$('#main').focus();$('#main').scrollIntoView();return}
 if(a.getAttribute('href').startsWith('#')){close();if(a.hash==='#services'){query='';cat=-1;who=0}if(a.hash===location.hash)render()}return}
 if(!b)return;
 let {action:k,arg:v}=b.dataset,n=Number(v);
 if(k==='close')close();
 if(k==='menu')popup(t('মেনু','Menu'),`<div class="menuitems">${['home','services','gd','track','station','info','media','data','about','contact','faq','sitemap'].map(menuLink).join('')}</div>`+btn('saved',t('আমার সেবা','My services'),'mlink','bookmark')+btn('access',t('সহজ ব্যবহার','Accessibility'),'mlink','accessibility')+btn('lang',t('English','বাংলা'),'mlink','languages')+btn('feedback',label('feedback'),'mlink','message-circle'),'drawer');
 if(k==='lang'){collect();en=!en;save('en',en);render(false)}
 if(k==='search'){popup(t('সেবা খুঁজুন','Find a service'),searchBox()+`<h3>${t('জনপ্রিয় সেবা','Popular services')}</h3>`+services.slice(0,5).map(x=>menuLink(x.id)).join(''));modal.querySelector('input').focus()}
 if(k==='access')access();
 if(k==='apply'){
  for(let cb of $$('[data-pref]')){let r=cb.dataset.pref;save(r,cb.checked);if(r==='big')big=cb.checked;if(r==='motion')motion=cb.checked;if(r==='contrast')contrast=cb.checked;if(r==='simple')simple=cb.checked}
  paused=motion||simple;collect();render(false)
 }
 if(k==='urgent')popup(label('hotline'),phoneList());
 if(k==='call'){let [tel,bn,english]=numbers.find(a=>a[0]===v);popup(t(bn,english),`<p>${t('নিচের বাটনটি ফোনের ডায়ালার খুলবে। শুধু প্রয়োজনে ব্যবহার করুন।','This opens your phone dialler. Use only when needed.')}</p><a href="tel:${tel}" class="primary">${icon('phone')}${t('কল করুন ','Call ')+num(tel)}</a>`)}
 if(k==='slide'||k==='scene'){changeScene(k==='slide'?slide+n:n);startClock()}
 if(k==='pause'){paused=!paused;startClock();b.innerHTML=icon(paused?'play':'pause');b.title=paused?t('চালান','Play'):t('থামান','Pause');b.setAttribute('aria-label',b.title)}
 if(k==='group'){
  const g=[0,1,2,6][n];let picks=services.filter(s=>s.cat===g||(n===2&&s.id==='fine'));
  popup(t(groups[g][1],groups[g][2]),`<div class="sheetgrid">${picks.map(x=>menuLink(x.id)).join('')}</div>`+go('services',label('services')+icon('arrow-right'),'textlink'),'sheet')
 }
 if(k==='who'){who=n;$$('[data-action=who]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.arg===v));$('#list').innerHTML=route()==='home'?homeCards():listHTML()}
 if(k==='cat'){cat=n;$$('[data-action=cat]').forEach(x=>x.classList.toggle('selected',x.dataset.arg===v));$('#list').innerHTML=listHTML()}
 if(k==='reset'){cat=-1;who=0;query='';render(false)}
 if(k==='star'){saved=saved.includes(v)?saved.filter(x=>x!==v):[...saved,v];save('saved',saved);let yes=saved.includes(v);
 if(b.closest('.card')){b.innerHTML=icon(yes?'bookmark-check':'bookmark');b.classList.toggle('liked',yes);b.title=(yes?t('বাদ দিন','Unsave'):t('সংরক্ষণ','Save'))+' '+label(v);b.setAttribute('aria-label',b.title)}
 else if(modal.open)showSaved();else render(false);toast(yes?t('আমার সেবায় রাখা হয়েছে','Saved to My services'):t('তালিকা থেকে সরানো হয়েছে','Removed'))}
 if(k==='saved')showSaved();
 if(k==='top')window.scrollTo({top:0,behavior:motion?'instant':'smooth'});
 if(k==='back'){collect();step=Math.max(1,step-1);render()}
 if(k==='sample'){let f=$('.wizard');f.topic.value=t('বিশ্ববিদ্যালয় গেট','University gate');f.when.value='2026-01-02';f.note.value=choice==='lost'?t('নীল রঙের একটি ব্যাগ হারিয়েছি।','I lost a blue bag.'):choice==='found'?t('একটি নীল ব্যাগ পেয়েছি।','I found a blue bag.'):t('এটি একটি কাল্পনিক ঘটনার বিবরণ।','This is a fictional incident.');collect()}
 if(k==='removefile'){file='';$('.wizard input[type=file]').value='';$('#fileinfo').innerText=''}
 if(k==='restart'){clearGD();render()}
 if(k==='proceed'){let s=service(v);if(s.target==='gd'){step=1;choice=v==='found'?'found':'lost'}setPath(s.target)}
 if(k==='copy'){try{await navigator.clipboard.writeText(record);toast(t('কপি হয়েছে','Copied'))}catch{toast(record)}}
 if(k==='assistant')popup(t('কী নিয়ে সাহায্য চান?','What do you need help with?'),`<p>${t('সঠিক সেবা পেতে একটি বিষয় বাছুন।','Choose a topic to find a service.')}</p>`+[['gd','কিছু হারিয়েছি','I lost something'],['cyber','অনলাইনে প্রতারণা','Online fraud'],['station','থানার তথ্য চাই','Find a station'],['track','আবেদনের খবর চাই','Check progress'],['faq','আরও প্রশ্ন','Other questions']].map(([id,b,e])=>go(id,t(b,e)+icon('arrow-right',17),'mlink')).join('')+btn('urgent',label('hotline'),'mlink','phone-call'));
 if(k==='feedback')popup(t('অভিজ্ঞতা কেমন ছিল?','How was your visit?'),`<p>${t('ডেমো মূল্যায়ন। কোনো তথ্য পাঠানো হবে না।','Sample feedback only. Nothing will be sent.')}</p><div class="row rate">${[['frown','কঠিন','Difficult'],['meh','মোটামুটি','Fair'],['smile','সহজ','Easy']].map(([ic,b,e],i)=>btn('rate',t(b,e),'outline',ic,i)).join('')}</div>`);
 if(k==='rate')popup(t('ধন্যবাদ','Thank you'),`<p>${t('আপনার বাছাই','Your choice')} — ${t(['কঠিন','মোটামুটি','সহজ'][n],['Difficult','Fair','Easy'][n])}. ${t('এটি সংরক্ষণ করা হয়নি।','It was not stored.')}</p>`+btn('close',t('শেষ করুন','Done'),'primary'));
 if(k==='article'){let s=stories[n];popup(t(s[2],s[3]),photo(s[0],'viewer')+'<p>'+t(s[6],s[7])+'</p>'+go(s[1],label(s[1])+icon('arrow-right',18),'primary'))}
 if(k==='filterstory'){mediaFilter=v;render(false)}
 if(k==='photo'){let p=photos[n];popup(nameOf(p),photo(p.name,'viewer')+ext(p.url,p.author,'textlink')+' · '+ext(p.terms,p.license,'textlink')+`<div class="actions">${btn('photo',t('আগের','Previous'),'outline','arrow-left',(n+photos.length-1)%photos.length)}${btn('photo',t('পরের','Next'),'outline','arrow-right',(n+1)%photos.length)}</div>`,'wide')}
 if(k==='clear')popup(t('ডেমো মুছবেন?','Clear demo data?'),btn('confirm',t('মুছে ফেলুন','Confirm'),'primary')+' '+btn('close',t('বাতিল','Cancel'),'outline'));
 if(k==='confirm'){clearGD();saved=[];big=en=contrast=simple=false;motion=matchMedia('(prefers-reduced-motion:reduce)').matches;paused=motion;for(let key of ['saved','big','en','contrast','simple','motion'])try{localStorage.removeItem('ps-'+key)}catch{}render();toast('মুছে ফেলা হয়েছে')}
 if(k==='csv'){let d=document.createElement('a');d.download='police-services.csv';d.href=URL.createObjectURL(new Blob(['\ufeffID,Bangla,English,Category\r\n'+services.map(s=>[s.id,s.bn,s.en,groups[s.cat][2]].map(x=>'"'+x.replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));d.click();setTimeout(()=>URL.revokeObjectURL(d.href),3000)}
});
function showSaved(){popup(t('আমার সেবা','My services'),(saved.length?saved.map(id=>`<div class="row">${menuLink(id)}${icoBtn('star','trash-2',t('বাদ দিন','Remove'),id)}</div>`).join(''):`<p>${t('সেবা কার্ডের বুকমার্ক চিহ্ন চাপলে সেবাটি এখানে থাকবে।','Bookmark a service card to find it here.')}</p>`)+go('services',label('services'),'primary')+go('track',label('track'),'outline'))}
document.addEventListener('submit',e=>{
 e.preventDefault();let f=e.target,d=new FormData(f),k=f.dataset.form;
 if(k==='search'||k==='filter'){query=d.get('q').trim();if(k==='search'){cat=-1;who=0;setPath('services')}else $('#list').innerHTML=listHTML()}
 if(k==='wizard'){collect();if(step===2&&!note.trim()){f.note.focus();toast(t('বিবরণ লিখুন','Add a description'));return}if(step===3)record='DEMO-'+Math.floor(10000+Math.random()*89999);step=Math.min(4,step+1);render()}
 if(k==='track'){let code=d.get('code').trim().toUpperCase(),built=!!record&&code===record;$('#progress').innerHTML=built||code==='DEMO-1024'?`<div class="alert">${icon('circle-check')}${built?t('নমুনা তৈরি • থানায় পাঠানো হয়নি','Sample created • not submitted'):t('ডেমো • পর্যালোচনায় (কাল্পনিক)','Demo • under review (fictional)')}</div>`:`<p role="alert">${t('রেফারেন্স মেলেনি। DEMO-1024 দিয়ে চেষ্টা করুন।','No match. Try DEMO-1024.')}</p>`}
});
window.addEventListener('hashchange',()=>{who=0;render()});
render();
