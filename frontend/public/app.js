// Configuración de la API
const API_BASE = (window.API_BASE || 'http://localhost:3000') + '/api';

// Generar partículas de fondo animadas
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;
  
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 5 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
    particlesContainer.appendChild(particle);
  }
}

// Emojis y colores para las portadas de libros
const bookCovers = ['📕', '📗', '📘', '📙', '📔', '📓', '📒', '📚'];
const coverGradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
  'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
];

// Variable global para almacenar los libros
let librosData = [];

// Función para cargar los libros desde la API
async function cargarLibros() {
  const btn = document.getElementById('btnCargar');
  if (!btn) return;
  
  const originalHTML = btn.innerHTML;
  btn.innerHTML = '<span class="loading"></span> Cargando...';
  btn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/libros`);
    
    if (!res.ok) {
      throw new Error(`Error HTTP: ${res.status}`);
    }
    
    const data = await res.json();
    librosData = data;
    
    // Actualizar contador
    const totalLibrosEl = document.getElementById('totalLibros');
    if (totalLibrosEl) {
      totalLibrosEl.textContent = data.length;
    }
    
    renderLibros(data);
  } catch (error) {
    console.error('Error al cargar libros:', error);
    const container = document.getElementById('listaLibros');
    if (container) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
          <div style="font-size: 4rem; margin-bottom: 1rem;">⚠️</div>
          <p style="color: #ef4444; font-size: 1.2rem; font-weight: 600;">Error al cargar el catálogo</p>
          <p style="color: #64748b; margin-top: 0.5rem;">${error.message}</p>
        </div>
      `;
    }
  } finally {
    btn.innerHTML = originalHTML;
    btn.disabled = false;
  }
}

// Función para renderizar los libros en el DOM
function renderLibros(libros) {
  const container = document.getElementById('listaLibros');
  if (!container) return;
  
  if (!libros || libros.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
        <div style="font-size: 4rem; margin-bottom: 1rem;">📚</div>
        <p style="color: #64748b; font-size: 1.2rem;">No hay libros en el catálogo</p>
        <p style="color: #94a3b8; margin-top: 0.5rem;">Intenta cargar el catálogo nuevamente</p>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  
  libros.forEach((libro, index) => {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    const coverEmoji = bookCovers[index % bookCovers.length];
    const coverGradient = coverGradients[index % coverGradients.length];
    const rating = (Math.random() * 2 + 3).toFixed(1);
    const stars = Math.floor(parseFloat(rating));
    
    card.innerHTML = `
      <div class="book-badge">ID: ${libro.id}</div>
      <div class="book-cover" style="background: ${coverGradient}">
        ${coverEmoji}
      </div>
      <div class="book-info">
        <div class="book-title">${libro.titulo || 'Sin título'}</div>
        <div class="book-author">por ${libro.autor || 'Autor desconocido'}</div>
        <div class="book-meta">
          <div class="book-rating">
            ${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}
          </div>
          <span style="font-size: 0.85rem; color: #64748b; font-weight: 600;">${rating}</span>
        </div>
      </div>
    `;
    
    // Click en la tarjeta para autocompletar el formulario
    card.addEventListener('click', () => {
      const libroIdInput = document.getElementById('libroId');
      if (libroIdInput) {
        libroIdInput.value = libro.id;
        libroIdInput.focus();
        
        // Scroll suave al formulario
        const formCard = document.querySelector('.form-card');
        if (formCard) {
          const yOffset = -100;
          const y = formCard.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
    
    container.appendChild(card);
  });
}

// Función de búsqueda en tiempo real
function setupSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;
  
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    if (!query) {
      renderLibros(librosData);
      return;
    }
    
    const filtered = librosData.filter(libro => {
      const titulo = (libro.titulo || '').toLowerCase();
      const autor = (libro.autor || '').toLowerCase();
      return titulo.includes(query) || autor.includes(query);
    });
    
    renderLibros(filtered);
  });
}

// Función para registrar préstamo
async function setupPrestamoForm() {
  const form = document.getElementById('formPrestamo');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const libroIdInput = document.getElementById('libroId');
    const usuarioInput = document.getElementById('usuario');
    const resultadoDiv = document.getElementById('resultado');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    if (!libroIdInput || !usuarioInput || !resultadoDiv || !submitBtn) return;
    
    const libro_id = Number(libroIdInput.value);
    const usuario = usuarioInput.value.trim();
    
    if (!usuario) {
      alert('Por favor ingresa un nombre de usuario');
      return;
    }
    
    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Procesando...';
    submitBtn.disabled = true;

    try {
      const res = await fetch(`${API_BASE}/prestamos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ libro_id, usuario })
      });
      
      const data = await res.json();
      resultadoDiv.style.display = 'block';
      
      if (res.ok) {
        resultadoDiv.style.borderLeft = '5px solid #10b981';
        resultadoDiv.style.background = 'rgba(16, 185, 129, 0.1)';
        resultadoDiv.textContent = `✅ ¡Préstamo registrado exitosamente!

Usuario: ${usuario}
Libro ID: ${libro_id}
Fecha: ${new Date().toLocaleString('es-ES')}

${JSON.stringify(data, null, 2)}`;
        
        // Incrementar contador de préstamos
        const totalPrestamosEl = document.getElementById('totalPrestamos');
        if (totalPrestamosEl) {
          const current = parseInt(totalPrestamosEl.textContent) || 0;
          totalPrestamosEl.textContent = current + 1;
        }
        
        // Limpiar formulario después de 2 segundos
        setTimeout(() => {
          form.reset();
        }, 2000);
      } else {
        resultadoDiv.style.borderLeft = '5px solid #ef4444';
        resultadoDiv.style.background = 'rgba(239, 68, 68, 0.1)';
        resultadoDiv.textContent = `❌ Error al registrar préstamo

${JSON.stringify(data, null, 2)}`;
      }
    } catch (error) {
      resultadoDiv.style.display = 'block';
      resultadoDiv.style.borderLeft = '5px solid #ef4444';
      resultadoDiv.style.background = 'rgba(239, 68, 68, 0.1)';
      resultadoDiv.textContent = `❌ Error de conexión

No se pudo conectar con el servidor.
${error.message}`;
    } finally {
      submitBtn.innerHTML = originalHTML;
      submitBtn.disabled = false;
    }
  });
}

// Función para acceder a ruta protegida
function setupProtectedRoute() {
  const btn = document.getElementById('btnProtegida');
  if (!btn) return;
  
  btn.addEventListener('click', async () => {
    const resultadoDiv = document.getElementById('protResult');
    if (!resultadoDiv) return;
    
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span class="loading"></span> Verificando...';
    btn.disabled = true;

    try {
      const res = await fetch(`${API_BASE}/protegida`, {
        headers: {
          'x-api-key': 'MI_API_KEY_SECRETA_2025'
        }
      });
      
      const data = await res.json();
      resultadoDiv.style.display = 'block';
      
      if (res.ok) {
        resultadoDiv.style.borderLeft = '5px solid #10b981';
        resultadoDiv.style.background = 'rgba(16, 185, 129, 0.1)';
        resultadoDiv.textContent = `✅ Acceso autorizado

🔓 Credenciales verificadas correctamente
⏰ ${new Date().toLocaleString('es-ES')}

${JSON.stringify(data, null, 2)}`;
      } else {
        resultadoDiv.style.borderLeft = '5px solid #ef4444';
        resultadoDiv.style.background = 'rgba(239, 68, 68, 0.1)';
        resultadoDiv.textContent = `❌ Acceso denegado

${JSON.stringify(data, null, 2)}`;
      }
    } catch (error) {
      resultadoDiv.style.display = 'block';
      resultadoDiv.style.borderLeft = '5px solid #ef4444';
      resultadoDiv.style.background = 'rgba(239, 68, 68, 0.1)';
      resultadoDiv.textContent = `❌ Error de conexión

${error.message}`;
    } finally {
      btn.innerHTML = originalHTML;
      btn.disabled = false;
    }
  });
}

// Event listener para el botón de cargar catálogo
function setupCargarButton() {
  const btnCargar = document.getElementById('btnCargar');
  if (btnCargar) {
    btnCargar.addEventListener('click', cargarLibros);
  }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Biblioteca Digital - Inicializando...');
  
  // Crear partículas de fondo
  createParticles();
  
  // Configurar event listeners
  setupCargarButton();
  setupSearch();
  setupPrestamoForm();
  setupProtectedRoute();
  
  // Cargar libros automáticamente
  cargarLibros();
  
  console.log('✅ Biblioteca Digital - Iniciada correctamente');
});

// También ejecutar cuando la ventana termine de cargar (por si acaso)
window.addEventListener('load', () => {
  // Si por alguna razón no se cargaron los libros, intentar de nuevo
  if (librosData.length === 0) {
    setTimeout(() => {
      const container = document.getElementById('listaLibros');
      if (container && container.children.length === 0) {
        cargarLibros();
      }
    }, 500);
  }
});