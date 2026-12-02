//*registra los elementos que son  puestos y lo lleva a la página de inicio*//
const formularioRegistro = document.getElementById("registroForm");
//*Aquí se definen varias de las variables que estaremos usando*//
formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;
    const semestre = document.getElementById("semestre").value;
//Verificamos qué las contraseñas coinciden, si no, manda un mensaje al usuario avisando
    if (password !== confirmar) {
        alert("las contrasenas no coinciden.");
        return;
    }
  //La contraseña debe ser de al menos 8 caracteres, de lo contrario manda un aviso
    if (password.length < 8) {
        alert("la contrasena debe tener 8 caracteres");
        return;
    }
//Aquí se verifica que el control de usuario sea nuevo para agregaf
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const existe = usuarios.some(usuario => usuario.control === control);
    if (existe) {
        alert("el numero de control ya existe");
        return;
    }
//Con esto validamos los datos ingresados para poder agregar al nuevo usuario
    const nuevoUsuario = {
        nombre: nombre,
        control: control,
        password: password,
        semestre: semestre
    };
    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("registro exitoso");
    window.location.href = "login.html";
});
