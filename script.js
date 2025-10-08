document.addEventListener('DOMContentLoaded', function(){
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', function(){
    if(!heroBg) return;
    const scrolled = window.scrollY;
    heroBg.style.transform = 'translateY(' + (scrolled * 0.12) + 'px)';
  });

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  }, {threshold:0.12});

  document.querySelectorAll('.animate-up, .animate-fade, .animate-scale').forEach(el=>{
    io.observe(el);
  });

  const btn = document.getElementById('open-form');
  if(btn){
    btn.addEventListener('click', function(){
      alert('Создайте Google Form и вставьте iframe в элемент с id="form-container" (инструкция в README).');
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth'});
    });
  });
});