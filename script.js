const messages = [
  "Happy one month, Mercy! Every day with you feels like sunshine — I'm so grateful for you.",
  "You're amazing, kind, and so beautiful inside and out. I love cheering you on every step of the way.",
  "Thank you for your laughter, your warmth, and the little moments we share. This is only the beginning.",
  "I pray God blesses you, opens doors, and surrounds you with favor and protection. You're a blessing to me and your generation.",
  "I'm right by your side, now and always — excited for the life we'll grow together. Forever starts today.",
  "You make my heart smile. Happy one month — here's to many more memories, naps, jokes, and dreams together."
];

const typeEl = document.getElementById('typeMessage');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const vol = document.getElementById('vol');
const audio = document.getElementById('bgAudio');

let idx = 0;
let typing = false;
let charIndex = 0;
let typeTimeout;

// Love elements containers
const heartsContainer = document.querySelector('.hearts');
const stageContainer = document.querySelector('.stage');

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, function(ch) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch];
  });
}

function typeMessage(i) {
  clearTimeout(typeTimeout);
  typing = true;
  charIndex = 0;
  typeEl.innerHTML = '';
  const text = messages[i];
  
  function step() {
    charIndex++;
    typeEl.innerHTML = escapeHtml(text.slice(0, charIndex)) + '<span class="cursor"></span>';
    
    if (charIndex < text.length) {
      // Randomize typing speed for more natural feel
      typeTimeout = setTimeout(step, 28 + Math.random() * 60);
    } else {
      typing = false;
      typeEl.innerHTML = escapeHtml(text) + '<span style="opacity:.6;margin-left:8px;font-size:13px;color:var(--muted)"> — ' + (i + 1) + '/' + messages.length + '</span>';
      
      // Add extra love when message completes
      spawnFloatingLove();
    }
  }
  
  step();
}

function showIndex(i) {
  idx = (i + messages.length) % messages.length;
  typeMessage(idx);
}

// Button event listeners
prevBtn.addEventListener('click', () => {
  if (typing) return;
  showIndex(idx - 1);
  spawnLoveHearts(5);
});

nextBtn.addEventListener('click', () => {
  if (typing) return;
  showIndex(idx + 1);
  spawnLoveHearts(5);
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') nextBtn.click();
  if (e.key === 'ArrowLeft') prevBtn.click();
  if (e.key === ' ') {
    e.preventDefault();
    togglePlay();
  }
  // Add love with 'L' key
  if (e.key === 'l' || e.key === 'L') {
    spawnLoveHearts(3);
    spawnFloatingLove();
  }
});

// Audio controls
playBtn.addEventListener('click', togglePlay);

vol.addEventListener('input', () => {
  audio.volume = vol.value;
});

// Set initial volume
audio.volume = vol.value;

// Add error handling for audio
audio.addEventListener('error', function(e) {
  console.log('Audio error:', e);
  playBtn.disabled = true;
  playBtn.textContent = 'No Audio';
  playBtn.title = 'Audio file not found or could not be loaded';
});

audio.addEventListener('loadeddata', function() {
  console.log('Audio loaded successfully');
});

function togglePlay() {
  if (audio.paused) {
    audio.play().catch((error) => {
      // Handle autoplay restrictions
      console.log('Autoplay prevented by browser:', error);
      alert('Click the play button to start the music (autoplay restricted by browser)');
    });
    playBtn.textContent = '❚❚ Pause';
    // Add love when music starts
    spawnLoveHearts(10);
  } else {
    audio.pause();
    playBtn.textContent = '▶ Play';
  }
}

// Heart animation effects
function spawnHeart() {
  const h = document.createElement('div');
  h.className = 'heart';
  
  const left = Math.random() * 100;
  const size = 18 + Math.random() * 36;
  
  h.style.left = left + '%';
  h.style.width = size + 'px';
  h.style.height = size + 'px';
  h.style.top = (70 + Math.random() * 20) + '%';
  h.style.opacity = (0.6 + Math.random() * 0.6);
  
  heartsContainer.appendChild(h);
  
  const rise = 7000 + Math.random() * 7000;
  
  h.animate([
    { transform: 'translateY(0) scale(1)', opacity: h.style.opacity },
    { transform: 'translateY(-420px) scale(1.25)', opacity: 0 }
  ], {
    duration: rise,
    easing: 'cubic-bezier(.2,.9,.2,1)'
  });
  
  setTimeout(() => {
    if (heartsContainer.contains(h)) {
      heartsContainer.removeChild(h);
    }
  }, rise + 50);
}

// Spawn multiple hearts at once
function spawnLoveHearts(count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      spawnHeart();
    }, i * 100);
  }
}

// Floating love emojis
function spawnFloatingLove() {
  const loveCount = 3 + Math.floor(Math.random() * 5);
  
  for (let i = 0; i < loveCount; i++) {
    setTimeout(() => {
      const love = document.createElement('div');
      love.className = 'floating-love';
      love.innerHTML = getRandomLoveEmoji();
      
      // Random position
      const left = Math.random() * 100;
      const size = 20 + Math.random() * 30;
      const opacity = 0.7 + Math.random() * 0.3;
      
      love.style.left = left + '%';
      love.style.fontSize = size + 'px';
      love.style.opacity = opacity;
      
      stageContainer.appendChild(love);
      
      // Animate the love element
      const animationDuration = 4000 + Math.random() * 3000;
      love.animate([
        { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: opacity },
        { transform: 'translateY(-200px) translateX(' + (Math.random() * 100 - 50) + 'px) rotate(' + (Math.random() * 360) + 'deg)', opacity: opacity * 0.7 },
        { transform: 'translateY(-400px) translateX(' + (Math.random() * 100 - 50) + 'px) rotate(' + (Math.random() * 720) + 'deg)', opacity: 0 }
      ], {
        duration: animationDuration,
        easing: 'cubic-bezier(0.2, 0.8, 0.4, 1)'
      });
      
      // Remove love after animation completes
      setTimeout(() => {
        if (stageContainer.contains(love)) {
          stageContainer.removeChild(love);
        }
      }, animationDuration);
    }, i * 200);
  }
}

// Get random love emoji
function getRandomLoveEmoji() {
  const emojis = ['❤️', '💖', '💘', '💕', '💞', '💓', '💗', '💙', '💚', '💛'];
  return emojis[Math.floor(Math.random() * emojis.length)];
}

// Adjust heart spawn rate based on screen size
const heartInterval = window.innerWidth < 600 ? 1200 : 700;
setInterval(spawnHeart, heartInterval);

// Initialize with first message
showIndex(0);

// Add extra love periodically
setInterval(() => {
  if (!audio.paused) {
    spawnFloatingLove();
  }
}, 10000);

// Mobile touch support
document.addEventListener('touchstart', handleTouchStart, false);
document.addEventListener('touchmove', handleTouchMove, false);
document.addEventListener('touchend', handleTouchEnd, false);

let xDown = null;
let yDown = null;

function handleTouchStart(evt) {
  xDown = evt.touches[0].clientX;
  yDown = evt.touches[0].clientY;
}

function handleTouchMove(evt) {
  if (!xDown || !yDown) {
    return;
  }

  let xUp = evt.touches[0].clientX;
  let yUp = evt.touches[0].clientY;

  let xDiff = xDown - xUp;
  let yDiff = yDown - yUp;

  if (Math.abs(xDiff) > Math.abs(yDiff)) {
    if (xDiff > 0) {
      // Swipe left
      nextBtn.click();
    } else {
      // Swipe right
      prevBtn.click();
    }
  }

  xDown = null;
  yDown = null;
}

function handleTouchEnd(evt) {
  // Add love on tap
  spawnLoveHearts(3);
  spawnFloatingLove();
}

// Prevent zoom on double tap
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
  const now = (new Date()).getTime();
  if (now - lastTouchEnd <= 300) {
    event.preventDefault();
  }
  lastTouchEnd = now;
}, false);

// Optimize for mobile performance
if ('ontouchstart' in window) {
  document.body.classList.add('touch-device');
}
