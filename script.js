// Interactive behaviors for the landing page
document.addEventListener('DOMContentLoaded', function(){
  // set year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // simple testimonial rotation
  const testimonials = Array.from(document.querySelectorAll('.testimonial'));
  let idx = 0;
  setInterval(()=>{
    testimonials.forEach((t,i)=> t.classList.toggle('active', i===idx));
    idx = (idx+1) % testimonials.length;
  }, 4500);

  // nav toggle for small screens
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  navToggle && navToggle.addEventListener('click', ()=>{
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    if(mainNav) mainNav.style.display = expanded ? 'none' : 'block';
  });

  // simple form submit handling (no backend)
  const form = document.querySelector('.contact-form');
  form && form.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Thanks — our sales team will reach out shortly.');
    form.reset();
  });
});
