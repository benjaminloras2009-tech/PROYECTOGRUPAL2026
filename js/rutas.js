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

// Página de contáctanos
if (window.location.pathname.endsWith("/page/contactanos.html")) {
    window.history.replaceState(null, "", "/page/contactanos");
}

// Página de opiniones
if (window.location.pathname.endsWith("/page/opiniones.html")) {
    window.history.replaceState(null, "", "/page/opiniones");
}

// Página de sucursales
if (window.location.pathname.endsWith("/page/sucursales.html")) {
    window.history.replaceState(null, "", "/page/sucursales");
}