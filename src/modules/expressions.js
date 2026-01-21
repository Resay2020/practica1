/**
 * Expressions Module
 * Maneja las expresiones faciales y miradas entre figuras
 */

export class ExpressionsManager {
  constructor() {
    this.purpleShape = null;
    this.blackShape = null;
    this.semicircleShape = null;
    this.capsuleShape = null;
    this.emailInput = null;
    this.passwordInput = null;
    this.isLookingAtEachOther = false;
  }

  /**
   * Inicializa el gestor de expresiones
   */
  init() {
    // Encontrar las figuras
    this.purpleShape = document.querySelector('.shape-rectangle-purple');
    this.blackShape = document.querySelector('.shape-rectangle-black');
    this.semicircleShape = document.querySelector('.shape-semicircle');
    this.capsuleShape = document.querySelector('.shape-capsule');
    
    // Encontrar los inputs del formulario
    this.emailInput = document.getElementById('email');
    this.passwordInput = document.getElementById('password');

    if (!this.purpleShape || !this.blackShape || !this.emailInput || !this.passwordInput) {
      console.warn('⚠️ ExpressionsManager: No se encontraron todos los elementos necesarios');
      return;
    }

    this.setupEventListeners();
    this.setupMouseTracking(); // Initialize mouse tracking
    console.log('😊 ExpressionsManager: Inicializado');
  }

  /**
   * Configura los event listeners para los inputs
   */
  setupEventListeners() {
    // Evento cuando hace focus en el email
    this.emailInput.addEventListener('focus', () => {
      this.showSurprisedExpression();
      this.showExcitedSemicircle();
      this.showGossipCapsule();
    });

    // Evento cuando empieza a escribir en el email
    this.emailInput.addEventListener('input', () => {
      this.showSurprisedExpression();
      this.showExcitedSemicircle();
      this.showGossipCapsule();
    });

    // Evento cuando pierde focus del email
    this.emailInput.addEventListener('blur', () => {
      // Solo resetear si no está en el password
      if (document.activeElement !== this.passwordInput) {
        this.resetExpression();
        this.resetSemicircle();
        this.resetCapsule();
      }
    });

    // Evento cuando hace focus en el password
    this.passwordInput.addEventListener('focus', () => {
      this.makeLookAtEachOther();
    });

    // Evento cuando empieza a escribir en el password
    this.passwordInput.addEventListener('input', () => {
      this.makeLookAtEachOther();
    });

    // Evento cuando pierde focus del password
    this.passwordInput.addEventListener('blur', () => {
      // Solo resetear si no está en el email
      if (document.activeElement !== this.emailInput) {
        this.resetExpression();
        this.resetLooks();
      }
    });
  }

  /**
   * Muestra la expresión de sorpresa en el rectángulo morado
   */
  showSurprisedExpression() {
    if (!this.purpleShape) return;
    
    this.purpleShape.classList.add('surprised');
    this.purpleShape.classList.remove('neutral');
    
    console.log('😲 Morado sorprendido!');
  }

  /**
   * Hace que el morado y el negro se miren mutuamente
   */
  makeLookAtEachOther() {
    if (!this.purpleShape || !this.blackShape) return;
    
    // Primero resetear expresión sorprendida
    this.resetExpression();
    
    // Hacer que se miren
    this.purpleShape.classList.add('looking-at-black');
    this.blackShape.classList.add('looking-at-purple');
    this.isLookingAtEachOther = true;
    
    console.log('👀 Morado y Negro se miran!');
  }

  /**
   * Resetea las miradas a la posición normal
   */
  resetLooks() {
    if (!this.purpleShape || !this.blackShape) return;
    
    this.purpleShape.classList.remove('looking-at-black');
    this.blackShape.classList.remove('looking-at-purple');
    
    // Forzar reset de pupilas
    const purplePupils = this.purpleShape.querySelectorAll('.pupil');
    const blackPupils = this.blackShape.querySelectorAll('.pupil');
    
    [...purplePupils, ...blackPupils].forEach(pupil => {
      pupil.classList.add('reset');
      setTimeout(() => pupil.classList.remove('reset'), 500);
    });
    
    this.isLookingAtEachOther = false;
    
    console.log('🔄 Miradas reseteadas');
  }

  /**
   * Resetea la expresión del morado a normal (semi-seria)
   */
  resetExpression() {
    if (!this.purpleShape) return;
    
    this.purpleShape.classList.remove('surprised');
    this.purpleShape.classList.remove('neutral');
    
    console.log('😐 Expresión normal');
  }

  /**
   * Limpia el gestor de expresiones
   */
  /**
   * Muestra la animación de emoción en el semicírculo
   */
  showExcitedSemicircle() {
    if (!this.semicircleShape) return;
    
    this.semicircleShape.classList.add('excited');
    console.log('😆 Semicírculo emocionado!');
  }

  /**
   * Resetea la animación del semicírculo
   */
  resetSemicircle() {
    if (!this.semicircleShape) return;
    
    this.semicircleShape.classList.remove('excited');
  }

  /**
   * Configura el seguimiento del mouse para la boca de la cápsula
   */
  setupMouseTracking() {
    if (!this.capsuleShape) return;
    
    this.capsuleMouth = this.capsuleShape.querySelector('.mouth');
    
    document.addEventListener('mousemove', (e) => {
      this.handleMouthTracking(e);
    });
  }

  /**
   * Calcula y aplica la rotación/posición de la boca basada en el mouse
   */
  /**
   * Calcula y aplica la rotación/posición de la boca basada en el mouse
   */
  handleMouthTracking(e) {
    if (!this.capsuleMouth || !this.capsuleShape) return;

    // Obtener rectángulo para calcular pivotes relativos al viewport
    const rect = this.capsuleShape.getBoundingClientRect();
    
    // Calcular centro para la lógica de "facing direction"
    const centerX = rect.left + rect.width / 2;
    const deltaX = e.clientX - centerX;

    // --- LÓGICA DE DIRECCIÓN (MIRADA) ---
    // Determinar si mira a la izquierda o derecha
    // Umbral de 60px para evitar "jitter" en el centro
    const isFacingLeft = deltaX < -60;
    
    if (isFacingLeft) {
      this.capsuleShape.classList.add('facing-left');
    } else if (deltaX > 60) {
      this.capsuleShape.classList.remove('facing-left');
    }
    
    // Verificar estado actual (puede no haber cambiado si estamos en la zona muerta)
    const currentFacingLeft = this.capsuleShape.classList.contains('facing-left');

    // --- LÓGICA DE PIVOTE Y ROTACIÓN ---
    // Definir el punto de pivote (Origen "B") basado en CSS
    let pivotX, pivotY;
    
    if (currentFacingLeft) {
      // Si mira a la izquierda: Pivote está a la DERECHA (Right: 60px)
      pivotX = rect.right - 60;
      pivotY = rect.top + 75;
    } else {
      // Si mira a la derecha: Pivote está a la IZQUIERDA (Left: 60px)
      pivotX = rect.left + 60;
      pivotY = rect.top + 75;
    }

    // Calcular ángulo entre el pivote y el mouse
    const angleRad = Math.atan2(e.clientY - pivotY, e.clientX - pivotX);
    let rotationDeg = angleRad * (180 / Math.PI);

    // Ajustar ángulo según la dirección de la barra
    if (currentFacingLeft) {
      // La barra apunta a la izquierda (180 grados naturales)
      // Ajustamos la rotación para que 0 sea "apuntar al mouse"
      // Si el mouse está a la izq (180 deg), queremos rotación 0.
      // Math: angle 180 -> rotation 0. angle 170 -> rotation -10.
      rotationDeg = rotationDeg - 180; 
      
      // Normalizar rango (-180 a 180)
      if (rotationDeg < -180) rotationDeg += 360;
      if (rotationDeg > 180) rotationDeg -= 360;
    }

    // --- LIMITAR ROTACIÓN ---
    // Restringir el ángulo para que no se rompa el cuello (ej. +/- 45 grados)
    // "Solo se va a inclinar a este eje"
    const maxRotation = 45;
    rotationDeg = Math.max(-maxRotation, Math.min(maxRotation, rotationDeg));

    // --- LÓGICA VERTICAL (MIRAR ARRIBA) ---
    // Mantener la clase para ojos, pero la boca ya la controlamos nosotros con rotación directa
    const deltaY = e.clientY - (rect.top + rect.height / 2);
    if (deltaY < -60) {
      this.capsuleShape.classList.add('looking-up');
    } else {
      this.capsuleShape.classList.remove('looking-up');
    }

    // --- APLICAR TRANSFORMACIÓN ---
    if (!this.capsuleShape.classList.contains('gossiping')) {
      // Solo rotación, SIN traslación (Punto B fijo)
      this.capsuleMouth.style.transform = `rotate(${rotationDeg}deg)`;
    } else {
       // Modo chisme: dejar que CSS controle
       this.capsuleMouth.style.transform = ''; 
    }
  }

  /**
   * Muestra la animación de chisme en la cápsula
   */
  showGossipCapsule() {
    if (!this.capsuleShape) return;
    
    this.capsuleShape.classList.add('gossiping');
    // Limpiar estilos inline para que el CSS tome control total de la animación
    if (this.capsuleMouth) {
       this.capsuleMouth.style.transform = '';
    }
    console.log('👀 Cápsula chismeando!');
  }

  /**
   * Resetea la animación de la cápsula
   */
  resetCapsule() {
    if (!this.capsuleShape) return;
    
    this.capsuleShape.classList.remove('gossiping');
  }

  destroy() {
    this.resetExpression();
    this.resetLooks();
    this.resetSemicircle();
    this.resetCapsule();
    console.log('😊 ExpressionsManager: Destruido');
  }
}

// Exportar una instancia singleton
export default new ExpressionsManager();
