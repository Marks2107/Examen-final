// Base de datos de lugares recreativos
const placesData = {
  olivar: {
    title: "Parque El Olivar",
    desc: "Bosque histórico con más de 1,600 olivos centenarios, lagunas artificiales, senderos peatonales y zonas tranquilas para lectura o paseo.",
    cat: "Parque Ecológico",
    hours: "06:00 AM - 10:00 PM",
    entry: "Gratuita"
  },
  kennedy: {
    title: "Parque Kennedy",
    desc: "Punto de encuentro cultural en Miraflores con anfiteatro, ferias de arte al aire libre, jardines floridos y cafés alrededor.",
    cat: "Parque y Plaza Urbana",
    hours: "24 horas",
    entry: "Gratuita"
  },
  malecon: {
    title: "Malecón Cisneros y Parque del Amor",
    desc: "Paseo frente al océano Pacífico ideal para caminatas al atardecer, ciclismo, áreas verdes y vista panorámica de la costa.",
    cat: "Mirador y Parque Costero",
    hours: "24 horas",
    entry: "Gratuita"
  },
  plazaMayor: {
    title: "Plaza Mayor de Lima",
    desc: "Corazón histórico de la ciudad rodeado de arquitectura colonial, piletas ornamentales y recorridos peatonales culturales.",
    cat: "Plaza Histórica",
    hours: "24 horas",
    entry: "Gratuita"
  },
  barranco: {
    title: "Plaza Chabuca y Puente de los Suspiros",
    desc: "Zona bohemia con miradores hacia la bajada de baños, plazas artísticas y espacios recreativos al aire libre.",
    cat: "Plaza Cultural",
    hours: "24 horas",
    entry: "Gratuita"
  }
};

// 1. Navegación entre las 3 pantallas
const tabBtns = document.querySelectorAll('.tab-btn');
const screens = document.querySelectorAll('.screen');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    screens.forEach(s => s.classList.remove('active'));

    btn.classList.add('active');
    const target = document.getElementById(btn.dataset.screen);
    target.classList.add('active');
  });
});

// 2. Interacción Pantalla 1 (Nube de datos + Buscador + Recomendaciones)
function updateCloud(placeKey) {
  const data = placesData[placeKey];
  if (!data) return;

  document.getElementById('cloud-title').textContent = data.title;
  document.getElementById('cloud-desc').textContent = data.desc;
  document.getElementById('cloud-cat').textContent = data.cat;
  document.getElementById('cloud-hours').textContent = data.hours;
  document.getElementById('cloud-entry').textContent = data.entry;
  document.getElementById('search-input').value = data.title;

  document.querySelectorAll('.rec-item').forEach(item => {
    item.classList.toggle('active', item.dataset.place === placeKey);
  });
}

document.querySelectorAll('.rec-item, .transparent-card').forEach(el => {
  el.addEventListener('click', () => {
    updateCloud(el.dataset.place);
  });
});

// 3. Interacción Pantalla 2 (Generar Plan + Validar, Editar, Borrar)
const plansSample = [
  {
    price: "S/ 15.00",
    note: "Ingreso libre + movilidad y café.",
    details: ["Duración estimada: 3 horas", "Punto de inicio: Parque El Olivar", "Nivel de caminata: Moderado"],
    steps: [
      "1. 15:00 - Recorrido por senderos del Parque El Olivar.",
      "2. 16:30 - Caminata hacia Óvalo Gutiérrez para café.",
      "3. 17:30 - Descanso en Plaza San Martín / Parque Kennedy."
    ]
  },
  {
    price: "S/ 8.00",
    note: "Pasaje en Corredor + entrada gratuita.",
    details: ["Duración estimada: 2.5 horas", "Punto de inicio: Malecón Cisneros", "Ideal para: Atardecer y fotos"],
    steps: [
      "1. 16:00 - Paseo en bicicleta por el Malecón de Miraflores.",
      "2. 17:15 - Parada fotográfica en el Parque del Amor.",
      "3. 18:00 - Tarde cultural en Parque Kennedy."
    ]
  }
];

let currentPlanIdx = 0;

document.getElementById('btn-generate-plan').addEventListener('click', () => {
  currentPlanIdx = (currentPlanIdx + 1) % plansSample.length;
  const plan = plansSample[currentPlanIdx];

  document.getElementById('plan-price').textContent = plan.price;
  document.getElementById('plan-price-note').textContent = plan.note;

  const detailsUl = document.getElementById('plan-details');
  detailsUl.innerHTML = plan.details.map(d => `<li>${d}</li>`).join('');

  const resultBox = document.getElementById('plan-result-content');
  resultBox.innerHTML = `<p><strong>Itinerario sugerido:</strong></p>` + plan.steps.map(s => `<p>${s}</p>`).join('');

  document.getElementById('plan-status').textContent = "Nuevo plan generado";
});

document.getElementById('btn-validate').addEventListener('click', () => {
  const status = document.getElementById('plan-status');
  status.textContent = "Plan Validado ✓";
  status.style.backgroundColor = "#1D63B8";
});

document.getElementById('btn-edit').addEventListener('click', () => {
  const resultBox = document.getElementById('plan-result-content');
  resultBox.setAttribute('contenteditable', 'true');
  resultBox.focus();
  document.getElementById('plan-status').textContent = "Editando texto...";
});

document.getElementById('btn-delete').addEventListener('click', () => {
  document.getElementById('plan-result-content').innerHTML = "<p><em>Plan borrado. Presiona 'Generar Plan' para crear uno nuevo.</em></p>";
  document.getElementById('plan-price').textContent = "S/ 0.00";
  document.getElementById('plan-status').textContent = "Vacío";
});

// 4. Interacción Pantalla 3 (Micrófono y Pedir Ayuda)
const btnMic = document.getElementById('btn-mic');
const micLabel = document.getElementById('mic-label');

btnMic.addEventListener('click', () => {
  btnMic.classList.toggle('listening');
  const isListening = btnMic.classList.contains('listening');

  if (isListening) {
    micLabel.textContent = "Escuchando voz...";
    setTimeout(() => {
      document.getElementById('voice-results-box').innerHTML = `
        <p class="transcript">Comando detectado: <strong>"Plazas históricas para visitar hoy por la tarde"</strong></p>
        <div class="voice-match">
          <h4>Plaza San Martín (Centro Histórico)</h4>
          <p>Amplia plaza monumental con iluminación nocturna y fácil acceso peatonal.</p>
        </div>
      `;
      document.getElementById('voice-data-box').innerHTML = `
        <div class="data-row"><span>Distrito:</span> <strong>Cercado de Lima</strong></div>
        <div class="data-row"><span>Aforo actual:</span> <strong>Medio (45%)</strong></div>
        <div class="data-row"><span>Distancia:</span> <strong>3.2 km</strong></div>
        <div class="data-row"><span>Costo:</span> <strong>Libre</strong></div>
      `;
      micLabel.textContent = "Te escuchamos";
      btnMic.classList.remove('listening');
    }, 1800);
  } else {
    micLabel.textContent = "Te escuchamos";
  }
});

document.getElementById('btn-help').addEventListener('click', () => {
  document.getElementById('voice-help-detail').innerHTML = `
    <strong>Guía rápida de comandos de voz:</strong><br>
    • "Parques gratuitos cerca de mí"<br>
    • "Plazas con zonas para hacer ejercicio"<br>
    • "Lugares recreativos abiertos ahora"
  `;
});
