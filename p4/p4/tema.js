// MODO NOCHE
// Este archivo hace que el botón de "Cambiar a noche" funcione.

// Busco el botón en la página por su nombre (id)
const boton = document.getElementById("boton-tema")


// Cuando alguien le hace clic al botón...
boton.addEventListener("click", () =>{
    // ...pongo o quito la clase "oscuro" en la página.
    // Los colores del modo noche los cambia el archivo styles.css
    document.body.classList.toggle("oscuro")

});
