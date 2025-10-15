function validarCedula(cedula) {
  // Quitar guiones o espacios
  cedula = cedula.replace(/[-\s]/g, "");

  // Verificar longitud (11 dígitos)
  if (cedula.length !== 11 || isNaN(cedula)) {
    return "estructura";
  }

  let suma = 0;
  let multiplicador = [1, 2, 1, 2, 1, 2, 1, 2, 1, 2];

  for (let i = 0; i < 10; i++) {
    let producto = parseInt(cedula[i]) * multiplicador[i];
    if (producto >= 10) producto = Math.floor(producto / 10) + (producto % 10);
    suma += producto;
  }

  let digitoVerificador = (10 - (suma % 10)) % 10;

  if (digitoVerificador === parseInt(cedula[10])) {
    return "correcta";
  } else {
    return "incorrecta";
  }
}

function validar() {
  const cedula = document.getElementById("cedula").value.trim();
  const resultado = document.getElementById("resultado");
  const estado = validarCedula(cedula);

  if (estado === "estructura") {
    resultado.innerHTML = "⚠️ CÉDULA INCORRECTA (estructura inválida)";
    resultado.className = "incorrecta";
  } else if (estado === "correcta") {
    resultado.innerHTML = "✅ CÉDULA ES CORRECTA";
    resultado.className = "correcta";
  } else {
    resultado.innerHTML = "❌ CÉDULA ES INCORRECTA";
    resultado.className = "incorrecta";
  }
}
