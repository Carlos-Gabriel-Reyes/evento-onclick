const button = document.getElementById("iniciar-sesion");
    button.addEventListener("click", () => {
    button.textContent = button.textContent === "Iniciar sesión"
    ? "Cerrar sesión"
    : "Iniciar sesión";
});

document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("agregar");
    const container = document.getElementById("definicioncontenedor");

    button.addEventListener("click", () => {
        const textarea = document.createElement('textarea');
        textarea.placeholder = "Petlopedia definida por ti";
        textarea.rows = 2;
        container.appendChild(textarea);
        button.style.display = "none";
    });
    });

document.addEventListener("DOMContentLoaded", () => {
    const botones = document.querySelectorAll(".megusta");

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            const definicion = boton.closest(".informacion");
            const titulo = definicion.querySelector("h2").textContent;
            const contador = definicion.querySelector(".contadorlikes");

            let likeactuales = parseInt(contador.textContent.match(/\d+/)[0]);
            likeactuales++;
            contador.textContent = `${likeactuales} likes`;

            alert(`¡Te gustó la definición de "${titulo}"!`);
        });
    });
});