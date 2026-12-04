// Cuenta atrás hasta la ceremonia (hora peninsular española).
const fechaBoda = new Date("2027-04-24T12:30:00+02:00");
const elementosCuenta = {
  dias: document.getElementById("dias"),
  horas: document.getElementById("horas"),
  minutos: document.getElementById("minutos"),
};

function actualizarCuentaAtras() {
  const diferencia = Math.max(0, fechaBoda.getTime() - Date.now());
  const minutosTotales = Math.floor(diferencia / 60_000);
  const dias = Math.floor(minutosTotales / (60 * 24));
  const horas = Math.floor((minutosTotales % (60 * 24)) / 60);
  const minutos = minutosTotales % 60;

  elementosCuenta.dias.textContent = String(dias);
  elementosCuenta.horas.textContent = String(horas).padStart(2, "0");
  elementosCuenta.minutos.textContent = String(minutos).padStart(2, "0");
}

actualizarCuentaAtras();
window.setInterval(actualizarCuentaAtras, 60_000);

const formulario = document.getElementById("formulario-boda");
const radiosAsistencia = formulario.querySelectorAll('input[name="asistencia"]');
const radiosAcompanado = formulario.querySelectorAll('input[name="acompanado"]');
const bloqueAcompanante = document.getElementById("bloque-acompanante");
const bloqueNombres = document.getElementById("bloque-nombres");
const bloqueTransporte = document.getElementById("bloque-transporte");
const bloqueAlimentacion = document.getElementById("bloque-alimentacion");

function mostrarBloque(bloque, mostrar) {
  bloque.classList.toggle("oculto", !mostrar);
  bloque.querySelectorAll("input, textarea, select").forEach((campo) => {
    campo.disabled = !mostrar;
    if (!mostrar && campo.type === "radio") campo.checked = false;
  });
}

function actualizarFormulario() {
  const asistencia = formulario.querySelector('input[name="asistencia"]:checked')?.value;
  const viene = asistencia === "si";
  mostrarBloque(bloqueAcompanante, viene);
  mostrarBloque(bloqueTransporte, viene);
  mostrarBloque(bloqueAlimentacion, viene);

  const acompanado = formulario.querySelector('input[name="acompanado"]:checked')?.value;
  mostrarBloque(bloqueNombres, viene && acompanado === "si");
}

radiosAsistencia.forEach((radio) => radio.addEventListener("change", actualizarFormulario));
radiosAcompanado.forEach((radio) => radio.addEventListener("change", actualizarFormulario));
actualizarFormulario();
