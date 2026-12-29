/* ============================================================
   Flow AI — formulario "Cotiza tu proyecto" de la home.

   No hay servidor (GitHub Pages), así que el formulario arma un
   mensaje de WhatsApp con los cinco campos y lo abre. Usa
   WHATSAPP_NUMBER de script.js, que se carga antes que este.
   El clic en "Pedir mi cotización por WhatsApp" lo registra recorrido.js como
   cualquier botón .btn.
   ============================================================ */
(function () {
  var form = document.getElementById("quoteForm");
  if (!form) return;

  // Los tres campos obligatorios y dónde va el error de cada uno.
  var OBLIGATORIOS = { nombre: "errNombre", tipo: "errTipo", reto: "errReto" };

  function marcar(name, valido) {
    var control = form.elements[name];
    var aviso = document.getElementById(OBLIGATORIOS[name]);
    control.closest(".field").classList.toggle("is-invalid", !valido);
    aviso.hidden = valido;
    if (valido) {
      control.removeAttribute("aria-invalid");
      control.removeAttribute("aria-describedby");
    } else {
      control.setAttribute("aria-invalid", "true");
      control.setAttribute("aria-describedby", aviso.id);
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var get = function (k) { return (data.get(k) || "").toString().trim(); };

    // Validación mínima: nombre, tipo y qué quiere resolver.
    var primero = null;
    Object.keys(OBLIGATORIOS).forEach(function (name) {
      var valido = get(name).length > 0;
      marcar(name, valido);
      if (!valido && !primero) primero = form.elements[name];
    });
    if (primero) { primero.focus(); return; }

    var lines = [
      "Hola Francisco, quiero cotizar un proyecto de IA personalizada.",
      "",
      "Nombre: " + get("nombre"),
      "Empresa: " + (get("empresa") || "—"),
      "Tipo de proyecto: " + get("tipo"),
      "Qué quiero resolver: " + get("reto"),
      "Presupuesto aproximado: " + (get("presupuesto") || "por definir"),
    ];
    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
  });

  // Quita el error en cuanto la persona corrige el campo.
  form.addEventListener("input", function (e) {
    if (OBLIGATORIOS[e.target.name] && e.target.value.trim()) marcar(e.target.name, true);
  });
})();
