// Página principal
if (window.location.pathname.endsWith("/index.html")) {
    window.history.replaceState(null, "", "/home");
}

// Página de reservas
if (window.location.pathname.endsWith("/page/reservas.html")) {
    window.history.replaceState(null, "", "/page/reservas");
}

// Página de galería
if (window.location.pathname.endsWith("/page/galeria.html")) {
    window.history.replaceState(null, "", "/page/galeria");
}