
(function(){
  function track(eventName, payload){
    try {
      const body = JSON.stringify({event: eventName, payload, ts: new Date().toISOString(), ua: navigator.userAgent});
      localStorage.setItem('lastEvent', body);
      fetch('/.netlify/functions/event-log', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body
      }).catch(()=>{});
      console.log('[track]', eventName, payload);
    } catch(e){ console.warn('track error', e); }
  }
  // Attach data-track click handlers
  document.addEventListener('click', function(e){
    const el = e.target.closest('[data-track]');
    if(el){
      track(el.getAttribute('data-track'), {href: el.getAttribute('href') || el.tagName});
    }
  });
  // Track form submits
  const form = document.querySelector('form[name="quote"]');
  if(form){
    form.addEventListener('submit', function(){
      track('form_submitted', {});
    });
  }
})();
  // Render testimonials if data file exists
  async function renderTestimonials(){
    try{
      const res = await fetch('/assets/data/testimonials.json', {cache:'no-store'});
      if(!res.ok) return;
      const items = await res.json();
      const grid = document.getElementById('testimonial-grid');
      if(!grid) return;
      grid.innerHTML = items.map(t => (
        `<div class="testimonial"><strong>${t.name}</strong> — <span class="hint">${t.role || ''}</span><br/>“${t.quote}”</div>`
      )).join('');
    }catch(e){ /* ignore */ }
  }
  renderTestimonials();
