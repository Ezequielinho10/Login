let intento = 3;

function Login() {
    if (intento > 1) {
        let user = document.getElementById("username").value;
        let password = document.getElementById("password").value;
        let mensaje = document.getElementById("mensaje");
        let intentos = document.getElementById("intentos");
        if (intento > 0) {

        if (user === "Admin" && password === "123") {
            document.getElementById("mensaje").textContent = "Bienvenido al sistema";
            mensaje.style.color = "green";
        } else {
            intento--;
            if (intento >0) {
                document.getElementById("mensaje").textContent =
                    "Usuario o contraseña incorrectos. Inténtalo de nuevo.";
                mensaje.style.color = "red";
            
    }else {
        intentos.textContent = "Has agotado tus intentos. Inténtalo más tarde.";
        intentos.style.color = "red";
        document.querySelector(".btn-login").disabled = true;
    }
        document.getElementById("loginButton").disabled = true;
    }
}
}
        }

