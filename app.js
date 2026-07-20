const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const city = document.getElementById('city').value.trim();
  const surface = document.getElementById('surface').value.trim();
  const frequency = document.getElementById('frequency').value;
  const message = document.getElementById('message').value.trim();

  const text = [
    'Bonjour GO-NETT, je souhaite vous présenter un besoin de nettoyage.',
    '',
    'Nom / Société : ' + name,
    'Téléphone : ' + phone,
    'Prestation : ' + service,
    'Ville : ' + city,
    'Surface : ' + (surface ? surface + ' m²' : 'à préciser'),
    'Fréquence : ' + frequency,
    message ? 'Précisions : ' + message : ''
  ].filter(Boolean).join('\n');

  window.open(
    'https://wa.me/33777757253?text=' + encodeURIComponent(text),
    '_blank',
    'noopener'
  );
});

document.getElementById('year').textContent = new Date().getFullYear();
