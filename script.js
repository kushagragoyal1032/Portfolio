  // TYPEWRITER
  const roles = ["Senior Software Engineer","React Developer","MERN Stack Expert","Drupal Specialist","Full Stack Engineer"];
  let ri=0,ci=0,del=false;
  const el=document.getElementById('typed-role');
  function type(){
    const w=roles[ri];
    if(!del){el.textContent=w.slice(0,++ci);if(ci===w.length){del=true;setTimeout(type,1800);return;}}
    else{el.textContent=w.slice(0,--ci);if(ci===0){del=false;ri=(ri+1)%roles.length;}}
    setTimeout(type,del?55:85);
  }
  type();

  // SCROLL REVEAL
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');}),{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

  // ACTIVE NAV
  const secs=document.querySelectorAll('section[id]');
  const links=document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll',()=>{
    let cur='';
    secs.forEach(s=>{if(window.scrollY>=s.offsetTop-80)cur=s.id;});
    links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${cur}`));
  });

  // EXP TOGGLE
  function switchTab(tab){
    document.querySelectorAll('.exp-tab').forEach((t,i)=>t.classList.toggle('active',(i===0&&tab==='mern')||(i===1&&tab==='drupal')));
    document.getElementById('panel-mern').classList.toggle('active',tab==='mern');
    document.getElementById('panel-drupal').classList.toggle('active',tab==='drupal');
  }

  // SEND
  function handleSend(btn){
    btn.textContent='⏳ Sending...';
    setTimeout(()=>{btn.textContent='✓ Message Sent!';btn.style.background='var(--green)';},1200);
  }