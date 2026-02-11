// Theme (persist)
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if(savedTheme) root.setAttribute('data-theme', savedTheme);

function toggleTheme(){
  const current = root.getAttribute('data-theme') || 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeBtn();
}

function updateThemeBtn(){
  const current = root.getAttribute('data-theme') || 'dark';
  const label = current === 'light' ? '☀️ Theme' : '🌙 Theme';
  const b1 = document.getElementById('themeBtn');
  const b2 = document.getElementById('themeBtn2');
  if(b1) b1.textContent = label;
  if(b2) b2.textContent = label;
}

document.getElementById('themeBtn')?.addEventListener('click', toggleTheme);
document.getElementById('themeBtn2')?.addEventListener('click', toggleTheme);
updateThemeBtn();

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn?.addEventListener('click', () => mobileMenu.classList.toggle('show'));
mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('show'));
});

// Copy email
const toast = document.getElementById('toast');
document.getElementById('copyEmail')?.addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText('gowraravikumar111@gmail.com');
    toast.style.display = 'block';
    toast.textContent = 'Email copied to clipboard ✅';
    setTimeout(() => toast.style.display = 'none', 1400);
  }catch(e){
    toast.style.display = 'block';
    toast.textContent = 'Copy failed — please copy manually.';
    setTimeout(() => toast.style.display = 'none', 1800);
  }
});

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));
