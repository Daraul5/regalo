document.addEventListener('DOMContentLoaded', () => {
    const btnLeer = document.getElementById('btn-leer');
    const btnCerrar = document.getElementById('btn-cerrar'); // <-- Nuevo botón
    const carta = document.getElementById('contenedor-carta');
    const ramo = document.getElementById('ramo');
    const contenedorTexto = document.getElementById('texto-escrito');

    // AQUÍ VA TU MENSAJE
    const mensaje = "Hola mi vida maia\n\nHice esto especialmente para ti.\n\nQuería decirte que me pareces una chica increíble y realmente me conquistas mas cada dia que pasa, vives en mi mente, vives en mi alma y vives en mi corazón.\n\nMe haces sentir tantas cosas todos los dias que vivo deseando verte cada dia mas, lucharé por consentirlo y haré que todos los dias sean especiales asi como tu haces los mios.\n\nEspero que te gusten estas flores <3.";
    let indiceActual = 0;
    let estaEscribiendo = false;

    // Al hacer clic en "Leer Carta"
    btnLeer.addEventListener('click', () => {
        btnLeer.style.opacity = '0';
        setTimeout(() => btnLeer.style.display = 'none', 500);
        
        if(ramo) ramo.classList.add('flores-atenuadas');
        
        carta.classList.add('abierta');

        if (!estaEscribiendo) {
            estaEscribiendo = true;
            setTimeout(escribirTexto, 800); 
        }
    });

    // NUEVO: Al hacer clic en la "✖" para cerrar
    btnCerrar.addEventListener('click', () => {
        // 1. Ocultar la carta
        carta.classList.remove('abierta');
        
        // 2. Quitar el desenfoque de las flores para que se vean brillantes de nuevo
        if(ramo) ramo.classList.remove('flores-atenuadas');
        
        // 3. Volver a mostrar el botón morado por si quiere leerla de nuevo
        btnLeer.style.display = 'block';
        setTimeout(() => btnLeer.style.opacity = '1', 50);
    });

    function escribirTexto() {
        if (indiceActual < mensaje.length) {
            contenedorTexto.textContent += mensaje.charAt(indiceActual);
            indiceActual++;
            let velocidad = Math.random() * (90 - 30) + 30; 
            setTimeout(escribirTexto, velocidad);
        }
    }
});