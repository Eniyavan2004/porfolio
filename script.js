// 3D Mouse tilt on cards
document.querySelectorAll('.sk-card,.proj-card,.str-card,.doc-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-8px) scale(1.03)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// Typing title animation
const titles = ['Full Stack Developer', 'Software Testing', 'Python Developer', 'Software Developer'];
let ti = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed-title');
function type() {
  const current = titles[ti];
  typedEl.textContent = deleting ? current.slice(0, ci--) : current.slice(0, ci++);
  if (!deleting && ci > current.length) { deleting = true; setTimeout(type, 1500); return; }
  if (deleting && ci < 0) { deleting = false; ti = (ti + 1) % titles.length; ci = 0; }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// Custom Cursor
const cur = document.getElementById('cur');
const cur2 = document.getElementById('cur2');
document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px';
  cur.style.top = e.clientY + 'px';
  cur2.style.left = e.clientX + 'px';
  cur2.style.top = e.clientY + 'px';
});
document.querySelectorAll('a,button,.doc-preview,.profile-frame').forEach(el => {
  el.addEventListener('mouseenter', () => cur.style.transform = 'translate(-50%,-50%) rotate(45deg) scale(1.8)');
  el.addEventListener('mouseleave', () => cur.style.transform = 'translate(-50%,-50%) rotate(45deg) scale(1)');
});

// Nav scroll
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 40);
});

// Scroll Reveal with 3D animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    } else {
      e.target.classList.remove('visible');
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale,.stagger').forEach(el => observer.observe(el));
