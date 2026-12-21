(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  let frame = 0;
  function onScroll() {
    if(frame) return;
    frame = requestAnimationFrame(() => {
      const range = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty('--scroll-progress', range > 0 ? Math.min(1,scrollY / range) : 0);
      if(!reduced.matches && scrollY < hero.offsetHeight) hero.style.setProperty('--hero-y', `${Math.min(28,scrollY*.05)}px`);
      frame = 0;
    });
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  if(matchMedia('(hover:hover) and (pointer:fine)').matches) {
    hero.addEventListener('pointermove', event => {
      if(reduced.matches) return;
      const box = hero.getBoundingClientRect();
      hero.style.setProperty('--hero-x', `${((event.clientX-box.left)/box.width-.5)*12}px`);
    });
    hero.addEventListener('pointerleave',()=>hero.style.setProperty('--hero-x','0px'));
  }
  if('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}
    }), {threshold:.06});
    document.querySelectorAll('.chapter-label,.overview-content,.experience-heading,.engineering-heading,.origin-text,.maker-heading').forEach(element=>{
      element.classList.add('reveal'); observer.observe(element);
    });
    document.documentElement.classList.add('motion-ready');
  }
  function animate(element) {
    if(reduced.matches || !element.animate) return;
    element.animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:330,easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  const visuals = {idle:'resident',action:'focus',interaction:'selfie',task:'scan',cutscene:'story'};
  document.addEventListener('lumina:state', event => {
    const state = event.detail;
    document.getElementById('state-display').textContent = state.toUpperCase();
    const img = document.getElementById('state-visual');
    img.src = `assets/${visuals[state]}.webp`;
    animate(document.getElementById('state-panel'));
    animate(document.getElementById('state-display'));
  });
  document.addEventListener('lumina:clip', event => {
    document.getElementById('clip-index').textContent = `REC / ${ {idle:'01',streaming:'02',time:'03'}[event.detail] }`;
    animate(document.querySelector('.footage-frame'));
  });
  document.addEventListener('lumina:phase', event => {
    document.querySelector('.sequence-display').style.setProperty('--phase',event.detail);
    animate(document.getElementById('phase-output'));
  });
})();
