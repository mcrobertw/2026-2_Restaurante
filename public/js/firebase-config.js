/**
 * ============================================================================
 * CAPA 1: CONFIGURACIÓN E INICIALIZACIÓN DE FIREBASE Y SERVICIOS EN LA NUBE
 * ============================================================================
 * Este archivo se carga SIEMPRE primero en todas las páginas HTML.
 * Provee la conexión centralizada a Firebase (Auth, Firestore, Storage)
 * y la integración con Cloudinary (almacenamiento gratuito de imágenes).
 */

// ── 1. CREDENCIALES DE TU PROYECTO FIREBASE ────────────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyDiIXUU-KTeZUBrtBuTPeCe-HDbnC4KRLY",
  authDomain: "restaurante2026-2.firebaseapp.com",
  projectId: "restaurante2026-2",
  storageBucket: "restaurante2026-2.firebasestorage.app",
  messagingSenderId: "529569623923",
  appId: "1:529569623923:web:c1f4b640f8cae4b5455f06"
};

// ── 2. INICIALIZAR FIREBASE (Garantizar Singleton) ──────────────────────────
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// ── 3. EXPOSICIÓN DE CLIENTES GLOBALES ─────────────────────────────────────
// Disponibles globalmente para todas las capas posteriores (auth.js, db.js, vistas)
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// ── 4. CONFIGURACIÓN DE CLOUDINARY (ALTERNATIVA GRATIS SIN TARJETA) ─────────
// Resuelve la limitación de plan Blaze en proyectos nuevos de Firebase Storage
const CLOUDINARY_CONFIG = {
  cloudName: "dks8d7xqa",
  uploadPreset: "restaurante_preset"
};

// ── 5. CONSTANTES GLOBALES DE NEGOCIO DEL RESTAURANTE ──────────────────────
const RESTAURANTE_INFO = {
  nombre: "Picantería La Buena Sazón",
  subtitulo: "Sucre - 24 de Mayo",
  ruc: "1391784920001",
  direccion: "Sucre - 24 de Mayo, Manabí - Ecuador",
  telefono: "+593 99 123 4567",
  email: "contacto@labuenasazon.com",
  ivaPorcentaje: 0.15 // Tarifa vigente Ecuador (15%)
};
