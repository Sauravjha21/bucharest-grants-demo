// Eligibility check on the start page
{
  const quiz = document.getElementById('quiz');
  if (quiz) {
    const out = document.getElementById('quiz-result');
    const sets = [...quiz.querySelectorAll('fieldset')];
    quiz.addEventListener('change', () => {
      const answered = sets.filter(fs => fs.querySelector('input:checked'));
      if (answered.length < sets.length) { out.innerHTML = ''; return; }
      const fails = sets.filter(fs => fs.querySelector('input[value="n"]:checked'));
      if (!fails.length) {
        out.innerHTML = '<div class="result"><h3>You can probably apply</h3><p>Based on your answers, your company meets the basic conditions.</p><ul><li>You could get up to €150,000</li><li>It costs nothing to apply</li><li>The questionnaire takes about 45 minutes</li></ul><a class="btn" href="#">Start your application</a></div>';
      } else {
        out.innerHTML = '<div class="result no"><h3>You may not be able to apply yet</h3><ul>' +
          fails.map(fs => '<li>' + fs.dataset.why + '</li>').join('') +
          '</ul><p><a href="#help">Contact the helpdesk</a> if you are not sure.</p></div>';
      }
    });
  }
}
