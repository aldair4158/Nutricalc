const carnes = {
  pollo: { asado: 1.9, frito: 2.6, cocido: 1.65 },
  res: { asado: 2.5, frito: 3.5, cocido: 2.0 },
  pescado: { asado: 1.2, frito: 2.0, cocido: 1.0 },
  cerdo: { asado: 2.7, frito: 3.8, cocido: 2.2 }
};

const frutas = {
  manzana: 0.57,
  banana: 0.89,
  naranja: 0.47,
  fresa: 0.33
};

const verduras = {
  zanahoria: { cruda: 0.41, cocida: 0.35 },
  brocoli: { cruda: 0.34, cocida: 0.35 },
  espinaca: { cruda: 0.23, cocida: 0.23 },
  calabaza: { cruda: 0.26, cocida: 0.20 }
};

const bebidas = {
  agua: 0,
  "jugo-naranja": 0.45,
  "jugo-manzana": 0.46,
  refresco: 0.42,
  leche: 0.42,
  "te-sin-azucar": 0.01
};


let caloriasTotales = 0;
let historialCalculos = [];

// Funcionm de guardar y cargar datos

// Cargar datos guardados al iniciar
function cargarDatosGuardados() {
  const datosGuardados = localStorage.getItem('caloriasTotales');
  const historialGuardado = localStorage.getItem('historialCalculos');
  
  if (datosGuardados) {
    caloriasTotales = parseFloat(datosGuardados);
  }
  
  if (historialGuardado) {
    historialCalculos = JSON.parse(historialGuardado);
  }
}

// Guardar datos en localStorage
function guardarDatos() {
  localStorage.setItem('caloriasTotales', caloriasTotales.toString());
  localStorage.setItem('historialCalculos', JSON.stringify(historialCalculos));
}

// Agregar entrada al historial
function agregarAlHistorial(tipo, descripcion, calorias) {
  const fecha = new Date();
  const entrada = {
    tipo: tipo,
    descripcion: descripcion,
    calorias: calorias,
    fecha: fecha.toLocaleString('es-MX')
  };
  
  historialCalculos.push(entrada);
  guardarDatos();
}


// Validar la entrada de datos

function validarCantidad(cantidad, mensajeElemento) {
  if (!cantidad || isNaN(cantidad) || cantidad <= 0) {
    mensajeElemento.innerHTML = '⚠️ <strong>Error:</strong> Por favor ingresa una cantidad válida mayor a 0.';
    mensajeElemento.style.backgroundColor = '#ffe6e6';
    mensajeElemento.style.borderLeftColor = '#e74c3c';
    return false;
  }
  return true;
}

// Calcular calorías de carnes
function calcularCalorias() {
  const carne = document.getElementById('carne').value;
  const preparacion = document.getElementById('preparacion').value;
  const cantidad = parseFloat(document.getElementById('cantidad').value);
  const resultado = document.getElementById('resultado');
  
  if (!validarCantidad(cantidad, resultado)) return;
  
  const caloriasPorcion = carnes[carne][preparacion];
  const caloriasCalculadas = caloriasPorcion * cantidad * 100;
  caloriasTotales += caloriasCalculadas;
  
  const descripcion = `${cantidad} porción(es) de ${carne} ${preparacion}`;
  agregarAlHistorial('Carne', descripcion, caloriasCalculadas);
  
  mostrarResultado(resultado, descripcion, caloriasCalculadas);
  document.getElementById('cantidad').value = '';
}

// Calcular calorías de frutas
function calcularCaloriasFruta() {
  const fruta = document.getElementById('fruta').value;
  const cantidad = parseFloat(document.getElementById('cantidadFruta').value);
  const resultado = document.getElementById('resultadoFruta');
  
  if (!validarCantidad(cantidad, resultado)) return;
  
  const caloriasPorcion = frutas[fruta];
  const caloriasCalculadas = caloriasPorcion * cantidad * 100;
  caloriasTotales += caloriasCalculadas;
  
  const descripcion = `${cantidad} porción(es) de ${fruta}`;
  agregarAlHistorial('Fruta', descripcion, caloriasCalculadas);
  
  mostrarResultado(resultado, descripcion, caloriasCalculadas);
  document.getElementById('cantidadFruta').value = '';
}

// Calcular calorías de verduras
function calcularCaloriasVerduras() {
  const verdura = document.getElementById('verdura').value;
  const preparacion = document.getElementById('preparacionVerdura').value;
  const cantidad = parseFloat(document.getElementById('cantidadVerdura').value);
  const resultado = document.getElementById('resultadoVerdura');
  
  if (!validarCantidad(cantidad, resultado)) return;
  
  const caloriasPorcion = verduras[verdura][preparacion];
  const caloriasCalculadas = caloriasPorcion * cantidad * 100;
  caloriasTotales += caloriasCalculadas;
  
  const descripcion = `${cantidad} porción(es) de ${verdura} ${preparacion}`;
  agregarAlHistorial('Verdura', descripcion, caloriasCalculadas);
  
  mostrarResultado(resultado, descripcion, caloriasCalculadas);
  document.getElementById('cantidadVerdura').value = '';
}

// Calcular calorías de bebidas
function calcularCaloriasBebidas() {
  const bebida = document.getElementById('bebida').value;
  const cantidad = parseFloat(document.getElementById('cantidadBebida').value);
  const resultado = document.getElementById('resultadoBebida');
  
  if (!validarCantidad(cantidad, resultado)) return;
  
  const caloriasPorMl = bebidas[bebida];
  const caloriasCalculadas = caloriasPorMl * cantidad;
  caloriasTotales += caloriasCalculadas;
  
  const bebidaNombre = bebida.replace('-', ' ');
  const descripcion = `${cantidad} ml de ${bebidaNombre}`;
  agregarAlHistorial('Bebida', descripcion, caloriasCalculadas);
  
  mostrarResultado(resultado, descripcion, caloriasCalculadas);
  document.getElementById('cantidadBebida').value = '';
}



// Mostrar los resultados 
function mostrarResultado(elemento, descripcion, calorias) {
  elemento.innerHTML = `
    <strong>✅ Resultado:</strong><br>
    ${descripcion} = <strong>${calorias.toFixed(2)} calorías</strong><br>
    <hr style="margin: 10px 0; border: none; border-top: 1px solid #ddd;">
    <strong>📊 Total acumulado: ${caloriasTotales.toFixed(2)} calorías</strong>
  `;
  elemento.style.backgroundColor = '#e8f5e9';
  elemento.style.borderLeftColor = '#12b83c';
  
  guardarDatos();
  actualizarMensajeTotal();
}

// Actualizar mensaje de total en todas las secciones
function actualizarMensajeTotal() {
  const mensaje = `Total acumulado: ${caloriasTotales.toFixed(2)} calorías`;
  
  const elementos = [
    'resultado',
    'resultadoFruta',
    'resultadoVerdura',
    'resultadoBebida'
  ];
  
  elementos.forEach(id => {
    const elemento = document.getElementById(id);
    if (elemento && elemento.innerHTML !== '* Aquí aparecerá el resultado.') {
      const textoActual = elemento.innerHTML;
      if (textoActual.includes('Total acumulado:')) {
        elemento.innerHTML = textoActual.replace(
          /Total acumulado:.*calorías/,
          `Total acumulado: ${caloriasTotales.toFixed(2)} calorías`
        );
      }
    }
  });
}

// ========================================
// FUNCIONES DE REINICIO
// ========================================

// Reiniciar contador
function reiniciarContador() {
  if (caloriasTotales > 0) {
    if (confirm('¿Estás seguro de que deseas reiniciar el contador? Esta acción no se puede deshacer.')) {
      caloriasTotales = 0;
      historialCalculos = [];
      guardarDatos();
      
      const mensajeReinicio = '✅ El contador ha sido reiniciado exitosamente.';
      
      document.getElementById('resultado').innerHTML = mensajeReinicio;
      document.getElementById('resultadoFruta').innerHTML = mensajeReinicio;
      document.getElementById('resultadoVerdura').innerHTML = mensajeReinicio;
      document.getElementById('resultadoBebida').innerHTML = mensajeReinicio;
      
      limpiarCampos();
    }
  } else {
    alert('El contador ya está en 0.');
  }
}

// Limpiar todos los campos de entrada
function limpiarCampos() {
  const campos = [
    'cantidad',
    'cantidadFruta',
    'cantidadVerdura',
    'cantidadBebida'
  ];
  
  campos.forEach(id => {
    const campo = document.getElementById(id);
    if (campo) campo.value = '';
  });
}

// Calcular el inc 

function calcularIMC() {
  const peso = parseFloat(document.getElementById("peso").value);
  const estatura = parseFloat(document.getElementById("estatura").value);
  const resultado = document.getElementById("resultadoIMC");

  // Validación de entrada
  if (isNaN(peso) || isNaN(estatura) || peso <= 0 || estatura <= 0) {
    resultado.innerHTML = "⚠️ <strong>Error:</strong> Ingresa valores válidos para peso y estatura.";
    resultado.style.backgroundColor = '#ffe6e6';
    resultado.style.borderLeftColor = '#e74c3c';
    return;
  }

  // Validación de rangos realistas
  if (peso > 500 || peso < 20) {
    resultado.innerHTML = "⚠️ <strong>Error:</strong> El peso debe estar entre 20 y 500 kg.";
    resultado.style.backgroundColor = '#ffe6e6';
    resultado.style.borderLeftColor = '#e74c3c';
    return;
  }

  if (estatura > 3 || estatura < 0.5) {
    resultado.innerHTML = "⚠️ <strong>Error:</strong> La estatura debe estar entre 0.5 y 3 metros.";
    resultado.style.backgroundColor = '#ffe6e6';
    resultado.style.borderLeftColor = '#e74c3c';
    return;
  }

  // Cálculo del IMC
  const imc = peso / (estatura * estatura);
  let estado = "";
  let emoji = "";
  let recomendacion = "";
  let color = "";

  if (imc < 18.5) {
    estado = "Bajo peso";
    emoji = "⚠️";
    recomendacion = "Se recomienda consultar con un nutriólogo para aumentar peso de forma saludable.";
    color = "#ffa500";
  } else if (imc < 24.9) {
    estado = "Peso normal";
    emoji = "✅";
    recomendacion = "¡Excelente! Mantén una dieta balanceada y ejercicio regular.";
    color = "#12b83c";
  } else if (imc < 29.9) {
    estado = "Sobrepeso";
    emoji = "⚠️";
    recomendacion = "Considera mejorar tus hábitos alimenticios y aumentar la actividad física.";
    color = "#ffa500";
  } else {
    estado = "Obesidad";
    emoji = "🔴";
    recomendacion = "Es importante consultar con un profesional de la salud para un plan personalizado.";
    color = "#e74c3c";
  }

  resultado.innerHTML = `
    <strong>${emoji} Tu IMC es: ${imc.toFixed(2)}</strong><br>
    <strong>Estado: ${estado}</strong><br>
    <hr style="margin: 10px 0; border: none; border-top: 1px solid #ddd;">
    <em>${recomendacion}</em>
  `;
  resultado.style.backgroundColor = '#e8f5e9';
  resultado.style.borderLeftColor = color;
}

function manejarEnvioFormulario(event) {
  event.preventDefault();
  
  const form = event.target;
  const formData = new FormData(form);
  const btnEnviar = document.getElementById('btnEnviar');
  const mensajeFormulario = document.getElementById('mensajeFormulario');
  
  // Deshabilitar botón y cambiar texto
  btnEnviar.disabled = true;
  btnEnviar.innerHTML = '⏳ Enviando...';
  
  // Mostrar mensaje de envío
  mensajeFormulario.innerHTML = '📤 Enviando tu mensaje...';
  mensajeFormulario.style.display = 'block';
  mensajeFormulario.style.backgroundColor = '#fff3cd';
  mensajeFormulario.style.borderLeftColor = '#ffc107';
  
  // Enviar formulario
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      // Éxito
      mensajeFormulario.innerHTML = '✅ <strong>¡Mensaje enviado exitosamente!</strong><br>Te responderemos pronto.';
      mensajeFormulario.style.backgroundColor = '#e8f5e9';
      mensajeFormulario.style.borderLeftColor = '#12b83c';
      
      // Limpiar formulario
      form.reset();
      
      // Restaurar botón después de 3 segundos
      setTimeout(() => {
        btnEnviar.disabled = false;
        btnEnviar.innerHTML = '📤 Enviar mensaje';
      }, 3000);
      
    } else {
      // Error
      mensajeFormulario.innerHTML = '❌ <strong>Error al enviar.</strong><br>Por favor intenta nuevamente.';
      mensajeFormulario.style.backgroundColor = '#ffe6e6';
      mensajeFormulario.style.borderLeftColor = '#e74c3c';
      
      btnEnviar.disabled = false;
      btnEnviar.innerHTML = '📤 Enviar mensaje';
    }
  })
  .catch(error => {
    // Error de red
    mensajeFormulario.innerHTML = '❌ <strong>Error de conexión.</strong><br>Verifica tu internet e intenta nuevamente.';
    mensajeFormulario.style.backgroundColor = '#ffe6e6';
    mensajeFormulario.style.borderLeftColor = '#e74c3c';
    
    btnEnviar.disabled = false;
    btnEnviar.innerHTML = '📤 Enviar mensaje';
  });
}


// Cargar datos cuando la página se carga
document.addEventListener('DOMContentLoaded', function() {
  cargarDatosGuardados();
  
  // Mostrar total acumulado si existe
  if (caloriasTotales > 0) {
    const mensaje = `📊 Tienes un total acumulado de <strong>${caloriasTotales.toFixed(2)} calorías</strong> de sesiones anteriores.`;
    
    const elementos = ['resultado', 'resultadoFruta', 'resultadoVerdura', 'resultadoBebida'];
    elementos.forEach(id => {
      const elemento = document.getElementById(id);
      if (elemento) {
        elemento.innerHTML = mensaje;
        elemento.style.backgroundColor = '#fff3cd';
        elemento.style.borderLeftColor = '#ffc107';
      }
    });
  }
});


const formulario = document.getElementById('formularioContacto');
  if (formulario) {
    formulario.addEventListener('submit', manejarEnvioFormulario);
  };