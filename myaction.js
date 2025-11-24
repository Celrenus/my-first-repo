// scripts.js

document.addEventListener('DOMContentLoaded', () => {
  // set years
  const y = new Date().getFullYear();
  document.getElementById('year')?.textContent = y;
  document.getElementById('yearAbout')?.textContent = y;

  // Hamburger toggle for small screens
  const hamb = document.querySelector('.hamburger');
  const nav = document.querySelector('.main-nav');
  if (hamb) {
    hamb.addEventListener('click', () => {
      const expanded = hamb.getAttribute('aria-expanded') === 'true';
      hamb.setAttribute('aria-expanded', String(!expanded));
      nav?.classList.toggle('open');
    });
  }

  /* PROFILE MODAL */
  const profileModal = document.getElementById('profileModal');
  const openProfile = document.getElementById('openProfile') || document.getElementById('profilePhoto');
  const closeProfileBtn = profileModal?.querySelector('.modal-close');

  function showModal(modal){
    if(!modal) return;
    modal.setAttribute('aria-hidden','false');
    // trap focus lightly
    const focusable = modal.querySelectorAll('button, a, input, textarea');
    focusable[0]?.focus();
    document.body.style.overflow = 'hidden';
  }
  function hideModal(modal){
    if(!modal) return;
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  openProfile?.addEventListener('click', () => showModal(profileModal));
  closeProfileBtn?.addEventListener('click', () => hideModal(profileModal));

  profileModal?.addEventListener('click', (e)=>{
    if(e.target === profileModal) hideModal(profileModal);
  });

  /* CONTACT FORM & CONFIRMATION MODAL */
  const contactForm = document.getElementById('contactForm');
  const confirmModal = document.getElementById('confirmModal');
  const confirmYes = document.getElementById('confirmYes');
  const confirmNo = document.getElementById('confirmNo');
  const toast = document.getElementById('toast');

  function showToast(msg = 'Sent!'){
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(()=> toast.style.display = 'none', 3200);
  }

  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // basic validity check
      if(!contactForm.checkValidity()){
        contactForm.reportValidity();
        return;
      }
      showModal(confirmModal);
    });
  }

  confirmNo?.addEventListener('click', () => {
    hideModal(confirmModal);
  });

  confirmYes?.addEventListener('click', () => {
    hideModal(confirmModal);
    // simulate submit
    showToast('Message sent — thank you!');
    contactForm.reset();
  });

  // close modals on Esc
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){
      document.querySelectorAll('.modal[aria-hidden="false"]').forEach(m => {
        m.setAttribute('aria-hidden','true');
      });
      document.body.style.overflow = '';
    }
  });

  // allow clicking outside to close modals
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (event) => {
      if(event.target === modal) modal.setAttribute('aria-hidden','true');
    });
  });

  // simple active nav highlighting
  document.querySelectorAll('.main-nav .nav-link').forEach(a=>{
    if(location.pathname.endsWith(a.getAttribute('href')) || location.pathname === '/' && a.getAttribute('href') === 'index.html'){
      a.classList.add('active');
    }
  });

});