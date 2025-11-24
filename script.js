document.addEventListener('DOMContentLoaded', () => {
  // AOS init
  if(window.AOS) AOS.init({ duration: 800, once: true, offset: 80 });

  // Footer year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // GSAP intro timeline
  if(window.gsap){
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".navbar", { y: -20, opacity: 0, duration: 0.5 })
      .from(".hero-title", { y: 28, opacity: 0, duration: 0.7 }, "-=0.2")
      .from(".hero-sub", { y: 16, opacity: 0, duration: 0.55 }, "-=0.45")
      .from(".hero-cta", { scale: 0.97, opacity: 0, duration: 0.45, stagger: 0.08 }, "-=0.35")
      .from("#heroCard", { scale: 0.97, opacity:0, duration:0.6, ease:"back.out(0.5)" }, "-=0.4");
  }

  // Hero card bob
  const heroCard = document.getElementById('heroCard');
  if(heroCard && window.gsap && !('ontouchstart' in window)){
    gsap.to(heroCard, { y: 8, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
  }

  // Project card tilt
  const projectCards = document.querySelectorAll('.project-card');
  if(!('ontouchstart' in window) && window.gsap){
    projectCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (py - 0.5) * 6;
        const ry = (px - 0.5) * -8;
        gsap.to(card, { rotationX: rx, rotationY: ry, transformPerspective: 800, transformOrigin: 'center', duration: 0.35 });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.5, ease: "power3.out" });
      });
    });
  }

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navCollapse = document.getElementById('navCollapse');
  if(navToggle && navCollapse && window.gsap){
    let open = false;
    navToggle.addEventListener('click', () => {
      open = !open;
      navToggle.setAttribute('aria-expanded', String(open));
      if(open){
        navCollapse.classList.add('show');
        gsap.fromTo(navCollapse, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.35 });
      } else {
        gsap.to(navCollapse, { height: 0, opacity: 0, duration: 0.28, onComplete: () => navCollapse.classList.remove('show') });
      }
    });
    navCollapse.querySelectorAll('a.nav-link').forEach(a => {
      a.addEventListener('click', () => {
        if(window.innerWidth < 992 && navCollapse.classList.contains('show')){
          navToggle.click();
        }
      });
    });
  }

  // Contact form demo
  const contactForm = document.getElementById('contactForm');
  const contactNotice = document.getElementById('contactNotice');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      if(!name.checkValidity()){ name.classList.add('is-invalid'); name.focus(); return; }
      if(!email.checkValidity()){ email.classList.add('is-invalid'); email.focus(); return; }
      if(!message.checkValidity()){ message.classList.add('is-invalid'); message.focus(); return; }
      contactNotice.textContent = 'Demo mode — message not sent. Thanks!';
      contactNotice.style.color = '#ffd166';
      if(window.gsap) gsap.fromTo(contactNotice, { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 });
      contactForm.reset();
      [name, email, message].forEach(i => i.classList.remove('is-invalid'));
    });
    ['name','email','message'].forEach(id => {
      const el = document.getElementById(id);
      if(el) el.addEventListener('input', () => el.classList.remove('is-invalid'));
    });
  }

  // Resume toast
  const resumeBtn = document.getElementById('downloadResume');
  if(resumeBtn){
    resumeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const toast = document.createElement('div');
      toast.className = 'toast-notice';
      toast.textContent = 'Resume demo — replace with actual PDF.';
      Object.assign(toast.style, { position:'fixed',right:'18px',bottom:'18px',background:'rgba(6,10,20,0.92)',color:'#fff',padding:'12px 16px',borderRadius:'10px',zIndex:9999 });
      document.body.appendChild(toast);
      if(window.gsap) gsap.fromTo(toast, { y:8, opacity:0 }, { y:0, opacity:1, duration:0.35 });
      setTimeout(()=>{ if(window.gsap) gsap.to(toast,{opacity:0,duration:0.45,onComplete:()=>toast.remove()}); else toast.remove(); },2400);
    });
  }

  // Keyboard support for project cards
  projectCards.forEach(card => {
    card.addEventListener('keydown', (evt) => {
      if(evt.key === 'Enter' || evt.key === ' ') {
        const link = card.querySelector('a');
        if(link) link.click();
      }
    });
  });
});
