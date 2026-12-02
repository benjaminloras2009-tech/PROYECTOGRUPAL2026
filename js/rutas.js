// Cambiar index.html por home en la URL
if (window.location.pathname.endsWith("/index.html")) {
    window.history.replaceState(null, "", "/home");
}