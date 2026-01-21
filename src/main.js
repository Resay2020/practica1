/**
 * Main Entry Point
 * Punto de entrada principal de la aplicación
 */

// Importar estilos
import './styles/main.css';
import './styles/animations.css';
import './styles/expressions.css';

// Importar módulos
import eyeTracker from './modules/eyeTracker.js';
import shapeManager from './modules/shapes.js';
import expressionsManager from './modules/expressions.js';

/**
 * Clase principal de la aplicación
 */
class App {
  constructor() {
    this.isInitialized = false;
    this.config = {
      debug: true
    };
  }

  /**
   * Inicializa la aplicación
   */
  init() {
    if (this.isInitialized) {
      console.warn('⚠️ App ya está inicializada');
      return;
    }

    this.log('🚀 Iniciando aplicación...');

    // Esperar a que el DOM esté completamente cargado
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.start());
    } else {
      this.start();
    }
  }

  /**
   * Inicia todos los módulos de la aplicación
   */
  start() {
    try {
      // Inicializar el gestor de figuras
      shapeManager.init();

      // Inicializar el tracker de ojos
      eyeTracker.init();

      // Inicializar el gestor de expresiones
      expressionsManager.init();

      // Configurar el formulario de login
      this.setupLoginForm();

      // Agregar información de rendimiento
      this.setupPerformanceMonitoring();

      this.isInitialized = true;
      this.log('✅ Aplicación inicializada correctamente');

      // Mostrar mensaje de bienvenida
      this.showWelcomeMessage();

    } catch (error) {
      console.error('❌ Error al inicializar la aplicación:', error);
    }
  }

  /**
   * Configura el formulario de login
   */
  setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    
    if (!loginForm) {
      console.warn('⚠️ Formulario de login no encontrado');
      return;
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleLogin(e);
    });

    // Toggle password visibility
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
      togglePassword.addEventListener('click', () => {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
      });
    }

    this.log('📝 Formulario de login configurado');
  }

  /**
   * Maneja el envío del formulario de login
   */
  handleLogin(event) {
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');

    this.log('🔐 Intento de login:', { email, remember: !!remember });

    // Simular login (aquí iría la lógica real)
    const loginButton = event.target.querySelector('.btn-login');
    loginButton.classList.add('loading');
    loginButton.disabled = true;

    setTimeout(() => {
      loginButton.classList.remove('loading');
      loginButton.classList.add('success');
      loginButton.textContent = '✓ Success!';
      
      setTimeout(() => {
        loginButton.classList.remove('success');
        loginButton.textContent = 'Log in';
        loginButton.disabled = false;
        
        // Mostrar mensaje de éxito
        this.showNotification('Login exitoso! 🎉', 'success');
      }, 1500);
    }, 2000);
  }

  /**
   * Muestra una notificación
   */
  showNotification(message, type = 'info') {
    console.log(`📢 [${type.toUpperCase()}] ${message}`);
    // Aquí se podría implementar un sistema de notificaciones visual
  }

  /**
   * Muestra mensaje de bienvenida en la consola
   */
  showWelcomeMessage() {
    if (!this.config.debug) return;

    console.log(`
    ╔═══════════════════════════════════════════════╗
    ║                                               ║
    ║   🎨 Proyecto Animado - Figuras Geométricas  ║
    ║                                               ║
    ║   👁️  Ojos que siguen el mouse               ║
    ║   ✨ Animaciones suaves y premium            ║
    ║   🚀 Construido con Vite + Vanilla JS        ║
    ║                                               ║
    ╚═══════════════════════════════════════════════╝
    
    💡 Mueve el mouse para ver las figuras cobrar vida!
    🖱️  Haz click en las figuras para interactuar
    `);
  }

  /**
   * Configura el monitoreo de rendimiento
   */
  setupPerformanceMonitoring() {
    if (!this.config.debug) return;

    let frameCount = 0;
    let lastTime = performance.now();
    let fps = 0;

    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        frameCount = 0;
        lastTime = currentTime;
        
        // Solo mostrar si el FPS es bajo
        if (fps < 50) {
          console.warn(`⚠️ FPS bajo detectado: ${fps} fps`);
        }
      }
      
      requestAnimationFrame(measureFPS);
    };

    measureFPS();
    this.log('📊 Monitoreo de rendimiento activado');
  }

  /**
   * Función de logging con control de debug
   */
  log(...args) {
    if (this.config.debug) {
      console.log(...args);
    }
  }

  /**
   * Limpia y destruye la aplicación
   */
  destroy() {
    eyeTracker.destroy();
    shapeManager.destroy();
    expressionsManager.destroy();
    this.isInitialized = false;
    this.log('🧹 Aplicación destruida');
  }
}

// Crear e inicializar la aplicación
const app = new App();
app.init();

// Exportar para acceso global (útil para debugging)
window.app = app;

// Hot Module Replacement (HMR) para Vite
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    console.log('🔄 HMR: Módulo actualizado');
  });
}
