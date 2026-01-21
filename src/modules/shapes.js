/**
 * Shapes Module
 * Define y gestiona las figuras geométricas con sus propiedades
 */

export class Shape {
  constructor(type, color, element) {
    this.type = type;
    this.color = color;
    this.element = element;
    this.eyes = [];
    this.isHovered = false;
    
    this.init();
  }

  /**
   * Inicializa la figura y sus interacciones
   */
  init() {
    this.setupInteractions();
    this.findEyes();
  }

  /**
   * Encuentra los ojos de esta figura
   */
  findEyes() {
    const eyeElements = this.element.querySelectorAll('.eye');
    this.eyes = Array.from(eyeElements);
  }

  /**
   * Configura las interacciones de la figura
   */
  setupInteractions() {
    // Hover effect
    this.element.addEventListener('mouseenter', () => {
      this.isHovered = true;
      this.onHover();
    });

    this.element.addEventListener('mouseleave', () => {
      this.isHovered = false;
      this.onLeave();
    });

    // Click effect
    this.element.addEventListener('click', () => {
      this.onClick();
    });
  }

  /**
   * Evento cuando el mouse entra en la figura
   */
  onHover() {
    console.log(`🎨 Hover en figura: ${this.type}`);
    // Aquí se pueden agregar efectos adicionales
  }

  /**
   * Evento cuando el mouse sale de la figura
   */
  onLeave() {
    // Efectos al salir
  }

  /**
   * Evento cuando se hace click en la figura
   */
  onClick() {
    console.log(`🎨 Click en figura: ${this.type}`);
    this.playClickAnimation();
  }

  /**
   * Reproduce una animación al hacer click
   * Ambos ojos parpadean simultáneamente (no secuencialmente)
   */
  playClickAnimation() {
    // Parpadear AMBOS ojos al mismo tiempo (sin offset)
    this.eyes.forEach((eye) => {
      eye.classList.add('blinking');
    });
    
    // Remover clase después de 120ms (sincronizado con CSS)
    setTimeout(() => {
      this.eyes.forEach((eye) => {
        eye.classList.remove('blinking');
      });
    }, 120);
  }

  /**
   * Actualiza las propiedades de la figura
   */
  update() {
    // Lógica de actualización si es necesaria
  }
}

/**
 * ShapeManager
 * Gestiona todas las figuras de la aplicación
 */
export class ShapeManager {
  constructor() {
    this.shapes = [];
  }

  /**
   * Inicializa todas las figuras del DOM
   */
  init() {
    const shapeElements = document.querySelectorAll('.shape');
    
    shapeElements.forEach(element => {
      const type = element.dataset.shape;
      const color = this.getShapeColor(type);
      
      const shape = new Shape(type, color, element);
      this.shapes.push(shape);
    });

    console.log(`🎨 ShapeManager: ${this.shapes.length} figuras inicializadas`);
  }

  /**
   * Obtiene el color de una figura según su tipo
   */
  getShapeColor(type) {
    const colorMap = {
      'semicircle': '#FF8C42',
      'rectangle-purple': '#6B4CE6',
      'rectangle-black': '#2D2D2D',
      'capsule': '#FFD93D'
    };

    return colorMap[type] || '#000000';
  }

  /**
   * Obtiene una figura por su tipo
   */
  getShapeByType(type) {
    return this.shapes.find(shape => shape.type === type);
  }

  /**
   * Actualiza todas las figuras
   */
  update() {
    this.shapes.forEach(shape => shape.update());
  }

  /**
   * Destruye todas las figuras
   */
  destroy() {
    this.shapes = [];
    console.log('🎨 ShapeManager: Todas las figuras destruidas');
  }
}

// Exportar una instancia singleton
export default new ShapeManager();
