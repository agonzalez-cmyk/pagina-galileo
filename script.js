// Espera a que todo el contenido del DOM (Document Object Model) esté completamente cargado.
document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Mensaje de Verificación y Buenas Prácticas ---
    console.log("Script cargado: EEST N°5 JS activo.");
    console.log("¡Recuerda que JavaScript se usa para añadir interactividad a la página!");

    // --- 2. Ejemplo de Interacción Real: Toggle de Clase al hacer Scroll ---
    // Objetivo: Añadir una sombra al header cuando el usuario se desplaza hacia abajo.
    
    const header = document.querySelector('header');
    
    // Función que se llama cada vez que el usuario se desplaza
    function checkScroll() {
        // window.scrollY devuelve la posición de desplazamiento vertical de la ventana
        if (window.scrollY > 50) {
            // Añade la clase 'scroll-activo' al header si el desplazamiento es mayor a 50px
            header.classList.add('scroll-activo');
        } else {
            // Remueve la clase si el usuario vuelve a la parte superior
            header.classList.remove('scroll-activo');
        }
    }

    // Asigna la función 'checkScroll' al evento 'scroll' de la ventana
    window.addEventListener('scroll', checkScroll);

    // Opcional: Llamar la función una vez al cargar por si la página ya se cargó desplazada
    checkScroll();
});

// Nota: Debes añadir el estilo .scroll-activo a tu archivo css/style.css 
// (Ver sección 3 a continuación)