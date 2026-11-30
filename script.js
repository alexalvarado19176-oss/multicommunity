const toggle = document.getElementById('language-toggle');
const html = document.documentElement;
const year = document.getElementById('year');
year.textContent = new Date().getFullYear();

function setLanguage(language) {
  html.lang = language;
  document.querySelectorAll('[data-es][data-en]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll('[data-es-aria][data-en-aria]').forEach((element) => {
    element.setAttribute('aria-label', element.dataset[`${language}Aria`]);
  });
  toggle.textContent = language === 'es' ? 'EN' : 'ES';
  toggle.setAttribute('aria-label', language === 'es' ? 'Switch to English' : 'Cambiar a español');
  document.title = language === 'es' ? 'Puentes | Recursos para todos' : 'Puentes | Resources for everyone';
  try { localStorage.setItem('puentes-language', language); } catch { /* Storage may be disabled. */ }
}

toggle.addEventListener('click', () => setLanguage(html.lang === 'es' ? 'en' : 'es'));
let savedLanguage = 'es';
try { savedLanguage = localStorage.getItem('puentes-language') || 'es'; } catch { /* Use Spanish by default. */ }
if (savedLanguage === 'en') setLanguage('en');
