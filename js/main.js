// Arranque: se carga al final, cuando todas las funciones ya existen

try { initApp(); } catch(e) { console.error("Error fatal en el inicio", e); }
applyLang();
