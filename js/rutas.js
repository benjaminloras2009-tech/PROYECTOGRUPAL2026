// Página principal
if (window.location.pathname.endsWith("/index.html")) {
    window.history.replaceState(null, "", "/home");
}

// Página de reservas dentro de page
if (window.location.pathname.endsWith("/page/reservas.html")) {
    window.history.replaceState(null, "", "/page/reservas");
}