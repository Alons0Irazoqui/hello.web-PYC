/* Contact form: floating-label state + mailto handoff (site has no backend). */
(function () {
  var form = document.getElementById('quote-form');
  if (!form) return;

  var status = document.getElementById('form-status');
  var fields = form.querySelectorAll('.field input, .field textarea');

  fields.forEach(function (el) {
    var wrap = el.closest('.field');
    function sync() { wrap.classList.toggle('has-value', el.value.trim() !== ''); }
    el.addEventListener('input', sync);
    el.addEventListener('blur', sync);
    sync();
  });

  function showStatus(msg, type) {
    if (!status) return;
    status.textContent = msg;
    status.className = 'form-status is-visible is-' + type;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nombre = form.nombre.value.trim();
    var email = form.email.value.trim();
    var mensaje = form.mensaje.value.trim();

    if (!nombre || !email || !mensaje) {
      showStatus('Completa todos los campos para continuar.', 'error');
      return;
    }

    var subject = 'Solicitud de presupuesto — ' + nombre;
    var body = 'Nombre: ' + nombre + '\nCorreo: ' + email + '\n\n' + mensaje;
    var mailto = 'mailto:servicios@proyectoycolocacion.com' +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    showStatus('Abriendo tu cliente de correo para enviar la solicitud…', 'success');
    window.location.href = mailto;
  });
})();
