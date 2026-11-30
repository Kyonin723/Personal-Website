const phrase = document.getElementById('apple-phrase');
const lines = ['人类在伊甸园吃了禁果，从此世界有了形状', '苹果从树上砸下，空间就有了引力'];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let timer;
let line = 0;
let length = 0;

function typeNext() {
  const text = lines[line];
  phrase.textContent = text.slice(0, ++length);
  if (length < text.length) {
    timer = setTimeout(typeNext, 95);
    return;
  }
  timer = setTimeout(() => {
    phrase.textContent = '';
    length = 0;
    line = (line + 1) % lines.length;
    timer = setTimeout(typeNext, 330);
  }, 3000);
}

function updateAnimation() {
  clearTimeout(timer);
  line = 0;
  length = 0;
  phrase.textContent = reducedMotion.matches ? lines.join('。') + '。' : '';
  if (!reducedMotion.matches) timer = setTimeout(typeNext, 650);
}

reducedMotion.addEventListener('change', updateAnimation);
updateAnimation();
