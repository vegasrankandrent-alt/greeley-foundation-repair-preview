(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Estimate forms with no Web3Forms key yet: check the fields, send nothing, and say so.
  document.querySelectorAll('form[data-unconnected]').forEach(function (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.querySelector('button').addEventListener('click', function () {
      if (!form.reportValidity()) return;
      form.querySelector('.form-status').textContent = 'The form works, but it is not connected yet. Nothing was sent.';
    });
  });
})();
