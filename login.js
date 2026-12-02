//este archi compara lo que el usuario escribio para saber si debe iniciar secion o rechazarlo 
const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );
    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );
    if (usuarioEncontrado) {
        alert("bienvenido, " + usuarioEncontrado.nombre + "!");
        sessionStorage.setItem(
            "usuarioActivo",
            usuarioEncontrado.control
        );
        window.location.href = "inicio.html";
    } else {
        alert("Numero de control o contrasena incorrectos.");
    }
});
