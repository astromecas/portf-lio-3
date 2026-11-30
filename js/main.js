// main.js

function esconderLoader() {
  var loader = document.getElementById('loader');
  if (loader) loader.classList.add('esconder');
}

window.addEventListener('load', esconderLoader);
setTimeout(esconderLoader, 2500);

var nav = document.getElementById('nav');
var navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
  nav.classList.toggle('compacto', window.scrollY > 50);

  var atual = '';
  document.querySelectorAll('section[id], div[id]').forEach(function(s) {
    if (window.scrollY >= s.offsetTop - 180) atual = s.id;
  });
  navLinks.forEach(function(a) {
    a.classList.toggle('ativo', a.getAttribute('href') === '#' + atual);
  });

  var btt = document.getElementById('voltarTopo');
  if (btt) btt.style.display = window.scrollY > 400 ? 'flex' : 'none';
});


var obs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (!e.isIntersecting) return;
    e.target.classList.add('visivel');
    e.target.querySelectorAll('.skill-barra').forEach(function(b) {
      b.style.width = b.dataset.w;
    });
  });
}, { threshold: 0.07 });

document.querySelectorAll('.skill-barra').forEach(function(b) {
  b.dataset.w = b.style.width;
  b.style.width = '0';
});

document.querySelectorAll('.reveal, .reveal-esq, .reveal-dir').forEach(function(el) {
  el.classList.add('escondido');
  obs.observe(el);
});


window.addEventListener('scroll', function() {
  var y = window.scrollY;
  var livrosBg = document.querySelector('.hero-livros-bg');
  if (livrosBg) livrosBg.style.transform = 'translateY(' + (y * 0.15) + 'px)';
});

// Parallax sutil no fundo animado do Hero ao mover o cursor
(function() {
  var hero = document.getElementById('topo');
  var heroBgWrap = document.getElementById('heroBgWrap');
  if (!hero || !heroBgWrap) return;

  var targetX = 0, targetY = 0;
  var currentX = 0, currentY = 0;
  var animando = false;

  hero.addEventListener('mousemove', function(e) {
    var rect = hero.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width - 0.5;
    var y = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = x * 8; // micro deslocamento nítido sem esticar
    targetY = y * 6;
    if (!animando) {
      animando = true;
      requestAnimationFrame(atualizarParallax);
    }
  });

  hero.addEventListener('mouseleave', function() {
    targetX = 0;
    targetY = 0;
  });

  function atualizarParallax() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    heroBgWrap.style.transform = 'translate3d(' + currentX.toFixed(2) + 'px, ' + currentY.toFixed(2) + 'px, 0)';

    if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
      requestAnimationFrame(atualizarParallax);
    } else {
      animando = false;
    }
  }
})();

// Fechar modal de matérias com tecla Escape
window.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && typeof fecharMateria === 'function') {
    fecharMateria();
  }
});

// Interatividade visual nas figuras mitológicas do layout (sem modais de texto)
(function() {
  function soltarParticulas(x, y, simbolo, qtd) {
    for (var i = 0; i < qtd; i++) {
      var el = document.createElement('span');
      el.className = 'pena-caindo';
      el.textContent = simbolo;
      var offsetX = (Math.random() - 0.5) * 90;
      var offsetY = (Math.random() - 0.5) * 60;
      el.style.left = (x + offsetX) + 'px';
      el.style.top = (y + offsetY) + 'px';
      el.style.setProperty('--dx', ((Math.random() - 0.5) * 140).toFixed(0) + 'px');
      el.style.setProperty('--dy', (160 + Math.random() * 180).toFixed(0) + 'px');
      el.style.setProperty('--rot', ((Math.random() - 0.5) * 360).toFixed(0) + 'deg');
      el.style.setProperty('--dur', (2 + Math.random() * 1.4).toFixed(2) + 's');
      document.body.appendChild(el);
      setTimeout((function(node) {
        return function() { if (node && node.parentNode) node.parentNode.removeChild(node); };
      })(el), 3600);
    }
  }

  var icaro = document.querySelector('.mito-icaro');
  if (icaro) {
    icaro.addEventListener('click', function(e) {
      icaro.classList.remove('caindo-click');
      void icaro.offsetWidth;
      icaro.classList.add('caindo-click');
      soltarParticulas(e.clientX, e.clientY, '🪶', 8);
      setTimeout(function() {
        icaro.classList.remove('caindo-click');
      }, 1250);
    });

    icaro.addEventListener('mouseenter', function(e) {
      soltarParticulas(e.clientX, e.clientY, '🪶', 3);
    });
  }

  ['.mito-eros', '.mito-atlas', '.mito-gracas'].forEach(function(sel) {
    var fig = document.querySelector(sel);
    if (!fig) return;
    fig.addEventListener('click', function(e) {
      soltarParticulas(e.clientX, e.clientY, '✦', 6);
    });
  });
})();
