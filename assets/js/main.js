// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Language toggle (visual only in the mockup)
document.querySelectorAll('.lang button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lang button').forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('is-active'); btn.setAttribute('aria-pressed', 'true');
  });
});

// Countdown
const cd = document.getElementById('countdown');
if (cd) {
  const deadline = new Date(cd.dataset.deadline).getTime();
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const diff = Math.max(0, deadline - Date.now());
    const d = Math.floor(diff / 864e5);
    const h = Math.floor(diff / 36e5) % 24;
    const m = Math.floor(diff / 6e4) % 60;
    cd.querySelector('[data-unit="d"]').textContent = d;
    cd.querySelector('[data-unit="h"]').textContent = pad(h);
    cd.querySelector('[data-unit="m"]').textContent = pad(m);
  };
  tick();
  setInterval(tick, 30000);
}

// Eligibility quick check
const quiz = document.getElementById('quiz');
if (quiz) {
  const total = 5;
  const count = document.getElementById('quiz-count');
  const bar = document.getElementById('quiz-bar');
  const result = document.getElementById('quiz-result');
  quiz.addEventListener('change', () => {
    const data = new FormData(quiz);
    const answers = [...data.values()];
    count.textContent = answers.length;
    bar.style.width = (answers.length / total) * 100 + '%';
    if (answers.length < total) { result.hidden = true; return; }
    const fails = [...quiz.querySelectorAll('fieldset')].filter(fs => fs.querySelector('input[value="n"]:checked'));
    result.hidden = false;
    if (!fails.length) {
      result.className = 'quiz__result ok';
      result.innerHTML = '<strong>You are likely eligible.</strong><ul><li>Grant: up to €150,000, 100% of eligible costs</li><li>Cost to you: nothing to apply</li><li>Time: about 45 minutes for the questionnaire, result in about 10 working days</li></ul><a class="btn btn--primary btn--sm" href="#">Start questionnaire</a>';
    } else {
      result.className = 'quiz__result warn';
      result.innerHTML = `<strong>${fails.length} condition${fails.length > 1 ? 's' : ''} not met yet</strong><ul>${fails.map(fs => '<li>' + fs.dataset.why + '</li>').join('')}</ul><a class="btn btn--ghost btn--sm" href="#help">Ask the helpdesk</a>`;
    }
  });
}
