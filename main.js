// cambio de tema 
// Busco el botón en la página por su nombre (id)
const boton = document.getElementById("boton-tema")


// Cuando alguien le hace clic al botón...
boton.addEventListener("click", () =>{
    // Los colores del modo noche los cambia el archivo styles.css
    document.body.classList.toggle("tema-claro")

});