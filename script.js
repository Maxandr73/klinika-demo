document.documentElement.classList.add('js');

const header = document.querySelector('.site-header');
const burger = document.querySelector('.burger');

if (burger && header) {
  burger.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  header.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('nav-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

document.querySelectorAll('form[data-appointment]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const serviceEl = form.querySelector('[name="service"]');
    const service = serviceEl ? serviceEl.options[serviceEl.selectedIndex].text : 'Консультация специалиста';
    const text = `Здравствуйте! Хочу записаться на приём в НейроГенезис.\nИмя: ${name}\nТелефон: ${phone}\nУслуга: ${service}`;
    const url = `https://wa.me/79993337245?text=${encodeURIComponent(text)}`;
    const success = form.querySelector('.form-success');
    if (success) success.style.display = 'block';
    window.open(url, '_blank', 'noopener');
  });
});
