// Sticky header shadow, scroll reveal and hero photo loading.
(function () {
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('is-stuck', window.scrollY > 60); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var hero = document.querySelector('.hero[data-photo]');
  if (hero) {
    var img = new Image();
    img.onload = function () {
      hero.querySelector('.hero__photo').style.backgroundImage = 'url("' + img.src + '")';
      hero.classList.add('has-photo');
    };
    img.src = hero.getAttribute('data-photo');
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('main .sec, main .aside section');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (t) {
      if (t.getBoundingClientRect().top < window.innerHeight) return; // already visible: no animation
      t.classList.add('reveal'); io.observe(t);
    });
  }
})();
