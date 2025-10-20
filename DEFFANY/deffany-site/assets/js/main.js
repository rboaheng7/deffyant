// Deffyant interactive JS
document.addEventListener('DOMContentLoaded', ()=>{
  // mobile nav
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  if(navToggle && siteNav){
    navToggle.addEventListener('click', ()=>{
      siteNav.classList.toggle('open');
      if(siteNav.classList.contains('open')){
        siteNav.style.display = 'flex';
        siteNav.style.flexDirection = 'column';
        siteNav.setAttribute('aria-hidden','false');
      } else {
        siteNav.style.display = '';
        siteNav.setAttribute('aria-hidden','true');
      }
    });
  }

  // footer years
  const yearEls = document.querySelectorAll('[id^="year"]');
  yearEls.forEach(el=>el.textContent = new Date().getFullYear());

  // subscribe form (single handler for any page)
  const subscribeForms = document.querySelectorAll('#subscribe-form');
  subscribeForms.forEach(form=>{
    form.addEventListener('submit',(ev)=>{
      ev.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      alert(`Thanks! ${email} is subscribed (demo).`);
      form.reset();
    });
  });

  // social links open external
  const socialLinks = document.querySelectorAll('.social-link');
  socialLinks.forEach(a=>{
    a.addEventListener('click',(ev)=>{
      ev.preventDefault();
      const href = a.getAttribute('data-href') || a.getAttribute('href');
      if(href && href !== '#') window.open(href,'_blank');
    });
  });

  // enroll modal
  window.openEnroll = function(e){
    const btn = e.currentTarget || e;
    const course = btn.dataset ? btn.dataset.course : (btn.getAttribute('data-course') || 'Course');
    const modal = document.getElementById('enroll-modal');
    document.getElementById('modal-course-title').textContent = `Enroll — ${course}`;
    modal.setAttribute('aria-hidden','false');
  }
  window.closeEnroll = function(){
    const modal = document.getElementById('enroll-modal');
    modal.setAttribute('aria-hidden','true');
    document.getElementById('enroll-msg').textContent = '';
  }

  // Theme toggle (default dark)
  const root = document.documentElement;
  const THEME_KEY = 'deffyant_theme';
  function applyTheme(t){
    if(t === 'light'){
      root.setAttribute('data-theme','light');
    } else {
      root.removeAttribute('data-theme');
    }
    // update toggles state and icon active classes
    document.querySelectorAll('#theme-toggle').forEach(btn=>{
      const isLight = t === 'light';
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      const moon = btn.querySelector('.icon.moon');
      const sun = btn.querySelector('.icon.sun');
      if(moon) moon.classList.toggle('active', !isLight);
      if(sun) sun.classList.toggle('active', isLight);
    });
  }
  // initialize theme from localStorage or default to dark
  const saved = localStorage.getItem(THEME_KEY);
  const initial = saved === 'light' ? 'light' : 'dark';
  applyTheme(initial);

  document.querySelectorAll('#theme-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
    // allow clicking the moon or sun icon directly
    const moon = btn.querySelector('.icon.moon');
    const sun = btn.querySelector('.icon.sun');
    if(moon){
      moon.addEventListener('click', (e)=>{ e.stopPropagation(); applyTheme('dark'); localStorage.setItem(THEME_KEY,'dark'); });
    }
    if(sun){
      sun.addEventListener('click', (e)=>{ e.stopPropagation(); applyTheme('light'); localStorage.setItem(THEME_KEY,'light'); });
    }
  });

  const enrollForm = document.getElementById('enroll-form');
  if(enrollForm){
    enrollForm.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      const email = document.getElementById('enroll-email').value;
      document.getElementById('enroll-msg').textContent = `Thanks! A preview has been sent to ${email} (demo).`;
      enrollForm.reset();
    });
  }

  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      document.getElementById('contact-msg').textContent = `Thanks ${name}! We'll reach out to ${email} soon (demo).`;
      contactForm.reset();
    });
  }
});
