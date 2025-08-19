
function startDay() {
  window.location.href = 'chapter2.html';
}


document.addEventListener('DOMContentLoaded', () => {
  const textDiv = document.getElementById('text');
  if (!textDiv) return;

  const lines = textDiv.dataset.lines
  ? JSON.parse(textDiv.dataset.lines)
  : [

    "Welcome back user404, Ronald",

    "It's 9 AM, OCT 18th, SYD",

    "Sorry, Location updated",

    "MELBOURNE",

    "Current local weather: 27 degrees, low wind",

    "Recommend avatar to match the weather today #AeolusShade612",
    
    "Check out the calendar for today."
  ];

  let lineIndex = 0;
  typeNextLine();

  function typeNextLine() {
    if (lineIndex >= lines.length) {
      const btn = document.getElementById('calendar-btn');
      if (btn) {
        btn.classList.remove('hidden');
        btn.addEventListener('click', () => {
          window.location.href = 'calendar.html';
        });
      }
      return; 
    }

    const p = document.createElement('p');
    textDiv.appendChild(p);
    let charIndex = 0;
    const line = lines[lineIndex];
    const interval = setInterval(() => {
      p.textContent += line[charIndex++];
      if (charIndex === line.length) {
        clearInterval(interval);
        p.style.opacity = 1;
        lineIndex++;
        setTimeout(typeNextLine, 800);
      }
    }, 80);
  }
});

/* hellped with copilot*/
document.addEventListener('DOMContentLoaded', () => {
  
  const container = document.getElementById('calendar-container');
  if (!container) return;

  const fullEvents = {
    1:  "Subscription hit 100k",
    4:  "Signed with Aura Glass — official influencer now",
    7:  "Launched limited edition “Spectral Glitch” avatar skin — sold out in 3h",
    9:  "Featured on “Virtual Vogue” podcast about digital identity",
    12: "Join the Pre-Con AR workshop on avatar customisation",
    17: "Fly to Melbourne",
    18: "Aura-Con Melbourne invitation"
  };

  const subsets = [
    [1, 4, 7],
    [1, 4, 7, 9, 12],
    Object.keys(fullEvents).map(n => +n)
  ];

  const configs = subsets.map((days, i) => ({
    title: "OCT '44",
    year: 1944,
    month: 9,
    events: days.reduce((o, d) => (o[d] = fullEvents[d], o), {}),
    highlightDay: i === 2 ? 18 : null
  }));

  configs.forEach(cfg => container.appendChild(makeCalendarPanel(cfg)));
});


const textNotes = {
  1: "Never would imagined that unboxing rare skin could let me hit this amount of subscriptions.",
  7: "Jesus, how much money would the Aura Glass company earn?",
  12: "OkieDokie, Aura Glass invited me to the biggest aura convention in Melbourne. Let's try the limited Hollywood retro skin on the day (with my 100k fans online!). I would assume the sales of this avatar are sure to skyrocket."
};

function openNoteModal(message) {
  const modal = document.getElementById('note-modal');
  const body  = document.getElementById('note-body');
  if (!modal || !body) return;
  body.textContent = message;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function makeCalendarPanel({title, year, month, events, highlightDay}) {
  const panel = document.createElement('section');
  panel.classList.add('calendar-panel');

  const h1 = document.createElement('h1');
  h1.textContent = title;
  panel.appendChild(h1);

  const grid = document.createElement('div');
  grid.classList.add('calendar');

  ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].forEach(d => {
    const hd = document.createElement('div');
    hd.classList.add('day','header');
    hd.textContent = d;
    grid.appendChild(hd);
  });

  
  const daysInMonth = new Date(year, month+1, 0).getDate();

  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement('div');
    cell.classList.add('day');

    const span = document.createElement('span');
    span.textContent = d;
    cell.appendChild(span);

    if (events[d]) {
      const ev = document.createElement('div');
      ev.classList.add('event');
      ev.textContent = events[d];
      cell.appendChild(ev);
    }


    if (textNotes[d]) {
      cell.classList.add('clickable');
      cell.addEventListener('click', () => openNoteModal(textNotes[d]));
    }

    
    if (d === 17) {
      cell.classList.add('clickable');
      cell.addEventListener('click', openPosterModal);
    }

    
    if (highlightDay === d) {
      cell.classList.add('current');
      cell.addEventListener('click', () => {
        window.location.href = 'story.html?slide=1';
      });
    }

    grid.appendChild(cell);
  }

  panel.appendChild(grid);
  return panel;
}

function openPosterModal() {
  const modal = document.getElementById('poster-modal');
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}


function closeModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.remove('open');
  modalEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}


document.addEventListener('click', (e) => {
  if (e.target.matches('[data-close]')) {
    const modal = e.target.closest('.modal');
    closeModal(modal);
  }
});


window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const openModals = document.querySelectorAll('.modal.open');
    const last = openModals[openModals.length - 1];
    closeModal(last);
  }
});



(function () {
  
  const onChapter2 =
    (document.body && document.body.dataset.page === 'chapter2') ||
    /(^|\/)chapter2\.html$/i.test(location.pathname);

  if (!onChapter2) return;

 
  const audioEl = document.getElementById('bg-glitch') || new Audio('glitch.mp3');
  audioEl.loop = true;
  audioEl.preload = 'auto';
  audioEl.volume = 0.25; 

  let started = false;

  async function startAudio() {
    if (started) return;
    try {
      await audioEl.play();
      started = true;
      
      window.removeEventListener('pointerdown', startAudioOnce, true);
      window.removeEventListener('keydown', startAudioOnce, true);
    } catch (err) {
  
    }
  }
  const startAudioOnce = () => startAudio();

  
  startAudio();

 
  window.addEventListener('pointerdown', startAudioOnce, true);
  window.addEventListener('keydown', startAudioOnce, true);

  window.addEventListener('pagehide', () => {
    try {
      audioEl.pause();
      audioEl.currentTime = 0;
    } catch {}
  });

  
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && started && audioEl.paused) {
      audioEl.play().catch(() => {});
    } else if (document.visibilityState === 'hidden') {
      audioEl.pause();
    }
  });
})();
