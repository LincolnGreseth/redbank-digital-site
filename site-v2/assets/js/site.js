// Redbank Digital — shared script
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Contact form: preselect "What do you need?" from ?need=
  var need = document.getElementById('need');
  if (need) {
    var param = new URLSearchParams(window.location.search).get('need');
    if (param) {
      var option = need.querySelector('option[data-need="' + param.replace(/[^a-z-]/gi, '') + '"]');
      if (option) { need.value = option.value; }
    }
  }
})();
