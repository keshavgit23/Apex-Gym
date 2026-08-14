const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx=0,my=0,tx=0,ty=0;
document.addEventListener('mousemove',(e)=>{
  mx=e.clientX;my=e.clientY;
  cursor.style.left=mx-6+'px';cursor.style.top=my-6+'px';
});
setInterval(()=>{
  tx+=(mx-tx)*0.12;ty+=(my-ty)*0.12;
  trail.style.left=tx-18+'px';trail.style.top=ty-18+'px';
},16);
document.querySelectorAll('a,button,[class*="btn"]').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    cursor.style.transform='scale(2)';
    trail.style.transform='scale(1.5)';
  });
  el.addEventListener('mouseleave',()=>{
    cursor.style.transform='scale(1)';
    trail.style.transform='scale(1)';
  });
});

// LOADER
window.addEventListener('load',()=>{
  setTimeout(()=>{
    const ldr=document.getElementById('loader');
    ldr.style.transition='opacity 0.6s';
    ldr.style.opacity='0';
    setTimeout(()=>ldr.remove(),600);
  },2600);
});

// NAVBAR
const nav=document.getElementById('navbar');
const offerH=()=>document.getElementById('offerBanner')?.offsetHeight||36;
window.addEventListener('scroll',()=>{
  if(window.scrollY>80){
    nav.classList.add('scrolled');
    nav.style.top='0';
  } else {
    nav.classList.remove('scrolled');
    nav.style.top=offerH()+'px';
  }
  // Active links
  const secs=['why','programs','gallery','trainers','pricing','testimonials','contact'];
  let curr='';
  secs.forEach(id=>{
    const el=document.getElementById(id);
    if(el&&window.scrollY>=el.offsetTop-200)curr=id;
  });
  document.querySelectorAll('.nav-link').forEach(a=>{
    a.classList.remove('active');
    if(a.getAttribute('href')==='#'+curr)a.classList.add('active');
  });
});

// HAMBURGER
const ham=document.getElementById('hamburger');
const mob=document.getElementById('mobileMenu');
ham.addEventListener('click',()=>{
  ham.classList.toggle('active');
  mob.classList.toggle('open');
  document.body.style.overflow=mob.classList.contains('open')?'hidden':'';
});
document.querySelectorAll('.mob-link').forEach(a=>{
  a.addEventListener('click',()=>{
    ham.classList.remove('active');mob.classList.remove('open');
    document.body.style.overflow='';
  });
});

// STATS COUNTER
function countUp(el,target,suffix=''){
  let start=0;
  const dur=2000;const step=dur/target;
  const timer=setInterval(()=>{
    start++;
    el.textContent=start+(suffix);
    if(start>=target)clearInterval(timer);
  },step<10?10:step);
}
const statsObserver=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      document.querySelectorAll('.stat-num').forEach(el=>{
        const t=parseInt(el.dataset.target);
        const suffix=el.dataset.suffix||'+';
        countUp(el,t,suffix);
      });
      statsObserver.disconnect();
    }
  });
},{threshold:0.5});
const statsEl=document.querySelector('.hero-stats');
if(statsEl)statsObserver.observe(statsEl);

// REVEAL ON SCROLL
const revealObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

// GALLERY
const galScroll=document.getElementById('galleryScroll');
const itemW=()=>galScroll.querySelector('.gallery-item').offsetWidth+16;
document.getElementById('galNext').addEventListener('click',()=>{
  galScroll.scrollBy({left:itemW(),behavior:'smooth'});
});
document.getElementById('galPrev').addEventListener('click',()=>{
  galScroll.scrollBy({left:-itemW(),behavior:'smooth'});
});

// TESTIMONIALS
let testiIdx=0;const testiSlides=document.querySelectorAll('.testi-slide');
const testiTrack=document.getElementById('testiTrack');
const dots=document.querySelectorAll('.testi-dot');
function goTesti(n){
  testiIdx=(n+testiSlides.length)%testiSlides.length;
  testiTrack.style.transform=`translateX(-${testiIdx*100}%)`;
  dots.forEach((d,i)=>d.classList.toggle('active',i===testiIdx));
}
document.getElementById('testiNext').addEventListener('click',()=>goTesti(testiIdx+1));
document.getElementById('testiPrev').addEventListener('click',()=>goTesti(testiIdx-1));
dots.forEach(d=>d.addEventListener('click',()=>goTesti(+d.dataset.idx)));
let testiAuto=setInterval(()=>goTesti(testiIdx+1),5000);
document.querySelector('.testi-wrap').addEventListener('mouseenter',()=>clearInterval(testiAuto));
document.querySelector('.testi-wrap').addEventListener('mouseleave',()=>{testiAuto=setInterval(()=>goTesti(testiIdx+1),5000);});

// BMI
function calcBMI(){
  const w=parseFloat(document.getElementById('bmiWeight').value);
  const h=parseFloat(document.getElementById('bmiHeight').value)/100;
  if(!w||!h||h<0.5||w<20){alert('Please enter valid height and weight.');return;}
  const bmi=w/(h*h);
  const bmiR=Math.round(bmi*10)/10;
  let cat,color,msg,pct;
  if(bmi<18.5){cat='Underweight';color='#60b8ff';msg='Consider a caloric surplus + strength training';pct=Math.max(5,(bmi/40)*100);}
  else if(bmi<25){cat='Healthy Weight';color='#4ade80';msg='Great shape! Maintain with balanced training';pct=(bmi/40)*100;}
  else if(bmi<30){cat='Overweight';color='#fbbf24';msg='Weight loss program recommended';pct=(bmi/40)*100;}
  else{cat='Obese';color='#FF2D2D';msg='Medical guidance + intensive fat-loss program';pct=Math.min(95,(bmi/40)*100);}
  document.getElementById('bmiNum').textContent=bmiR;
  document.getElementById('bmiNum').style.background=`linear-gradient(135deg,${color},${color}aa)`;
  document.getElementById('bmiNum').style.webkitBackgroundClip='text';
  document.getElementById('bmiNum').style.webkitTextFillColor='transparent';
  document.getElementById('bmiCat').textContent=cat;
  document.getElementById('bmiCat').style.color=color;
  document.getElementById('bmiMsg').textContent=msg;
  document.getElementById('bmiFill').style.background=`linear-gradient(90deg,${color},${color}88)`;
  setTimeout(()=>document.getElementById('bmiFill').style.width=pct+'%',50);
  document.getElementById('bmiResult').classList.add('show');
  document.getElementById('bmiRingNum').textContent=bmiR;
  document.getElementById('bmiRingCat').textContent=cat;
}

// FAQ
document.querySelectorAll('.faq-q').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const item=btn.parentElement;
    const isOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
    if(!isOpen)item.classList.add('open');
  });
});

// CONTACT FORM
function submitForm(){
  const name=document.getElementById('cName').value;
  const phone=document.getElementById('cPhone').value;
  const goal=document.getElementById('cGoal').value;
  if(!name||!phone||!goal){alert('Please fill in all required fields.');return;}
  document.getElementById('contactForm').style.display='none';
  document.getElementById('formSuccess').classList.add('show');
}

// COUNTDOWN
function updateCountdown(){
  const target=new Date();target.setDate(target.getDate()+7);
  target.setHours(23,59,59,0);
  const now=new Date();const diff=target-now;
  if(diff>0){
    const d=Math.floor(diff/86400000);
    const h=Math.floor((diff%86400000)/3600000);
    const m=Math.floor((diff%3600000)/60000);
    const s=Math.floor((diff%60000)/1000);
    document.getElementById('cDays').textContent=String(d).padStart(2,'0');
    document.getElementById('cHours').textContent=String(h).padStart(2,'0');
    document.getElementById('cMins').textContent=String(m).padStart(2,'0');
    document.getElementById('cSecs').textContent=String(s).padStart(2,'0');
  }
}
setInterval(updateCountdown,1000);updateCountdown();

// PARALLAX HERO
window.addEventListener('scroll',()=>{
  const y=window.scrollY;
  const bg=document.querySelector('.hero-bg-img');
  if(bg)bg.style.transform=`scale(1.1) translateY(${y*0.3}px)`;
  const fl=document.querySelector('.float-circle');
  if(fl)fl.style.transform=`translateY(${-y*0.1}px)`;
});

// MAGNETIC BUTTONS
document.querySelectorAll('.btn-primary,.btn-secondary,.nav-cta').forEach(btn=>{
  btn.addEventListener('mousemove',(e)=>{
    const r=btn.getBoundingClientRect();
    const x=e.clientX-r.left-r.width/2;
    const y=e.clientY-r.top-r.height/2;
    btn.style.transform=`translate(${x*0.15}px,${y*0.15}px)`;
  });
  btn.addEventListener('mouseleave',()=>{btn.style.transform='';});
});

// TILT CARDS
document.querySelectorAll('.why-card').forEach(card=>{
  card.addEventListener('mousemove',(e)=>{
    const r=card.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-0.5)*10;
    const y=((e.clientY-r.top)/r.height-0.5)*-10;
    card.style.transform=`translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave',()=>{card.style.transform='';});
});

// SMOOTH ACTIVE NAV on init
nav.style.top=offerH()+'px';