(() => {
  const c = window.invitationConfig;
  const $ = (id) => document.getElementById(id);
  if (!c) return;
  const setText = (id, value) => { if ($(id) && value) $(id).textContent = value; };
  setText('dateText', c.dateText);
  setText('timeText', c.timeText);
  setText('addressText', c.addressText);
  document.title = 'YOUR KITCHEN | دعوة الافتتاح';
  if (c.mapUrl) $('mapLink').href = c.mapUrl;

  $('openInvite').addEventListener('click', () => {
    document.body.classList.add('opened');
    $('welcome').scrollIntoView({ behavior: 'smooth' });
  });

  const target = new Date(c.eventDate).getTime();
  const pad = n => String(n).padStart(2, '0');
  function updateCountdown() {
    const diff = target - Date.now();
    if (!Number.isFinite(target) || diff <= 0) {
      ['days','hours','minutes','seconds'].forEach(id => setText(id, '00'));
      setText('countdownNote', 'النهارده يوم افتتاح YOUR KITCHEN!');
      return;
    }
    setText('days', pad(Math.floor(diff / 86400000)));
    setText('hours', pad(Math.floor(diff / 3600000) % 24));
    setText('minutes', pad(Math.floor(diff / 60000) % 60));
    setText('seconds', pad(Math.floor(diff / 1000) % 60));
  }
  updateCountdown(); setInterval(updateCountdown, 1000);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
