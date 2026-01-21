/**
 * EyeTracker Module
 * Maneja la lógica de seguimiento del mouse para las pupilas de las figuras geométricas
 */

export class EyeTracker {
  constructor() {
    this.eyes = [];           // Lista plana de todos los ojos (para tracking)
    this.eyeGroups = [];      // Ojos agrupados por figura (para parpadeo sincronizado)
    this.mouseX = 0;
    this.mouseY = 0;
    this.animationFrameId = null;
    this.isTracking = false;

    // Configuración
    this.config = {
      maxDistance: 10, // Distancia máxima que puede moverse la pupila
      smoothing: 0.15, // Factor de suavizado (0-1, menor = más suave)
      blinkInterval: 3000, // Intervalo de parpadeo en ms
      blinkChance: 0.3, // Probabilidad de parpadeo (0-1)
    };
  }

  /**
   * Inicializa el tracker y encuentra todos los ojos en el DOM
   */
  init() {
    this.findEyes();
    this.setupEventListeners();
    this.startTracking();
    this.startBlinking();
  }

  /**
   * Encuentra todos los elementos de ojos en el DOM
   * Los agrupa por figura (shape) para parpadeo sincronizado
   */
  findEyes() {
    // Agrupar ojos por figura
    const shapes = document.querySelectorAll(".shape");
    
    shapes.forEach((shape) => {
      const eyeElements = shape.querySelectorAll(".eye");
      const shapeEyes = [];

      eyeElements.forEach((eyeElement) => {
        const pupil = eyeElement.querySelector(".pupil");

        if (pupil) {
          const eyeData = {
            element: eyeElement,
            pupil: pupil,
            currentX: 0,
            currentY: 0,
            targetX: 0,
            targetY: 0,
          };
          
          // Añadir a la lista individual (para tracking)
          this.eyes.push(eyeData);
          // Añadir a la lista de la figura (para parpadeo)
          shapeEyes.push(eyeData);
        }
      });

      // Guardar grupo de ojos por figura
      if (shapeEyes.length > 0) {
        this.eyeGroups.push({
          shape: shape,
          eyes: shapeEyes,
          shapeName: shape.dataset.shape || 'unknown'
        });
      }
    });

    console.log(`👁️ EyeTracker: ${this.eyes.length} ojos encontrados en ${this.eyeGroups.length} figuras`);
  }

  /**
   * Configura los event listeners para el mouse
   */
  setupEventListeners() {
    // Tracking del mouse
    document.addEventListener("mousemove", (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });

    // Touch support para móviles
    document.addEventListener("touchmove", (e) => {
      if (e.touches.length > 0) {
        this.mouseX = e.touches[0].clientX;
        this.mouseY = e.touches[0].clientY;
      }
    });
  }

  /**
   * Calcula la posición de la pupila basada en la posición del mouse
   */
  calculatePupilPosition(eye) {
    // Obtener el centro del ojo
    const rect = eye.element.getBoundingClientRect();
    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;

    // Calcular el vector desde el ojo al mouse
    const dx = this.mouseX - eyeCenterX;
    const dy = this.mouseY - eyeCenterY;

    // Calcular el ángulo y la distancia
    const angle = Math.atan2(dy, dx);
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Limitar la distancia al máximo permitido
    const limitedDistance = Math.min(distance / 10, this.config.maxDistance);

    // Calcular la nueva posición de la pupila
    eye.targetX = Math.cos(angle) * limitedDistance;
    eye.targetY = Math.sin(angle) * limitedDistance;
  }

  /**
   * Actualiza la posición de todas las pupilas con suavizado
   */
  updatePupils() {
    this.eyes.forEach((eye) => {
      // Calcular la posición objetivo
      this.calculatePupilPosition(eye);

      // Aplicar suavizado (interpolación lineal)
      eye.currentX += (eye.targetX - eye.currentX) * this.config.smoothing;
      eye.currentY += (eye.targetY - eye.currentY) * this.config.smoothing;

      // Aplicar la transformación
      eye.pupil.style.transform = `translate(${eye.currentX}px, ${eye.currentY}px)`;
    });
  }

  /**
   * Inicia el loop de animación
   */
  startTracking() {
    if (this.isTracking) return;

    this.isTracking = true;

    const animate = () => {
      this.updatePupils();
      this.animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    console.log("👁️ EyeTracker: Tracking iniciado");
  }

  /**
   * Detiene el tracking
   */
  stopTracking() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
      this.isTracking = false;
      console.log("👁️ EyeTracker: Tracking detenido");
    }
  }

  /**
   * Hace parpadear un grupo de ojos de forma natural (ambos ojos al mismo tiempo)
   * @param {Object} eyeGroup - Objeto del grupo de ojos a parpadear
   */
  blinkEyeGroup(eyeGroup) {
    // Verificar si algún ojo ya está parpadeando
    const isBlinking = eyeGroup.eyes.some(eye => 
      eye.element.classList.contains("blinking")
    );
    
    if (isBlinking) {
      return;
    }

    // Parpadear AMBOS ojos simultáneamente
    eyeGroup.eyes.forEach(eye => {
      eye.element.classList.add("blinking");
    });

    // Duración sincronizada con la animación CSS (120ms)
    setTimeout(() => {
      eyeGroup.eyes.forEach(eye => {
        eye.element.classList.remove("blinking");
      });
    }, 120);
  }

  /**
   * Programa el próximo parpadeo para un grupo de ojos (figura)
   * @param {Object} eyeGroup - Objeto del grupo de ojos
   * @param {number} index - Índice de la figura (para variación)
   */
  scheduleNextBlink(eyeGroup, index) {
    // Intervalo base: ~2 parpadeos por minuto (cada 25-35 segundos)
    const baseInterval = 25000; // 25 segundos base
    const randomVariation = Math.random() * 10000; // 0-10 segundos de variación
    
    // Cada FIGURA tiene un offset único para evitar sincronización entre figuras
    const shapeOffset = index * 1000; // 1 segundo de diferencia entre figuras
    
    const nextBlinkTime = baseInterval + randomVariation + shapeOffset;

    setTimeout(() => {
      // Probabilidad de parpadeo (90% - natural)
      if (Math.random() < 0.9) {
        this.blinkEyeGroup(eyeGroup);
      }
      
      // Programar el siguiente parpadeo
      this.scheduleNextBlink(eyeGroup, index);
    }, nextBlinkTime);
  }

  /**
   * Inicia el sistema de parpadeo ASÍNCRONO y NATURAL
   * Cada FIGURA parpadea independientemente, pero sus ojos están sincronizados
   */
  startBlinking() {
    console.log(`👁️ Sistema de parpadeo natural iniciado - ${this.eyeGroups.length} figuras`);
    
    // Cada FIGURA tiene su propio ciclo de parpadeo independiente
    this.eyeGroups.forEach((eyeGroup, index) => {
      // Delay inicial aleatorio proporcional a la nueva frecuencia
      const initialDelay = Math.random() * 10000; // 0-10 segundos antes del primer parpadeo
      
      setTimeout(() => {
        this.scheduleNextBlink(eyeGroup, index);
      }, initialDelay);
    });
  }

  /**
   * Actualiza la configuración del tracker
   */
  updateConfig(newConfig) {
    this.config = { ...this.config, ...newConfig };
  }

  /**
   * Limpia y destruye el tracker
   */
  destroy() {
    this.stopTracking();
    this.eyes = [];
    console.log("👁️ EyeTracker: Destruido");
  }
}

// Exportar una instancia singleton
export default new EyeTracker();
