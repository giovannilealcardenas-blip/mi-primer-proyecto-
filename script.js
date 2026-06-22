// FUNCIÓN PARA AGENDAR CITA
function agendarCita() {
    const fecha = document.getElementById('fecha-cita').value;
    const hora = document.getElementById('hora-cita').value;

    // Validación rápida de que el usuario sí eligió una fecha
    if (!fecha) {
        alert("⚠️ Por favor, selecciona un día para tu asesoría premium.");
        return;
    }

    // Aquí mandas la alerta chida de éxito
    alert(`✨ ¡Cita Agendada con Éxito! ✨\n\nTe esperamos el día ${fecha} a las ${hora}. Te enviamos un correo de confirmación con los detalles de tu pulsera.`);
}

// FUNCIÓN PARA ABRIR EL VIDEO REAL EN UN LIGHTBOX
function abrirLightbox(titulo, descripcion, rutaVideo) {
    // 1. Creamos el fondo oscuro del Lightbox
    const lightbox = document.createElement('div');
    lightbox.id = 'video-lightbox';
    lightbox.style = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.85); display: flex; justify-content: center;
        align-items: center; z-index: 9999; transition: all 0.3s ease;
    `;

    // 2. Creamos la estructura interna (El contenedor, el video y los textos)
    lightbox.innerHTML = `
        <div style="background: white; width: 90%; max-width: 700px; border-radius: 16px; overflow: hidden; position: relative; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
            <button onclick="cerrarLightbox()" style="position: absolute; top: 15px; right: 15px; background: #fff; border: none; font-size: 1.5rem; cursor: pointer; width: 35px; height: 35px; border-radius: 50%; box-shadow: 0 2px 10px rgba(0,0,0,0.2); z-index: 10;">✕</button>
            
            <video width="100%" controls autoplay style="display: block; background: #000;">
                <source src="${rutaVideo}" type="video/mp4">
                Tu navegador no soporta este video.
            </video>
            
            <div style="padding: 20px; font-family: sans-serif;">
                <h3 style="margin: 0 0 10px 0; color: #333; font-size: 1.4rem;">${titulo}</h3>
                <p style="margin: 0; color: #666; line-height: 1.5;">${descripcion}</p>
            </div>
        </div>
    `;

    // 3. Lo metemos a la página
    document.body.appendChild(lightbox);
}

// FUNCIÓN PARA CERRAR EL LIGHTBOX
function cerrarLightbox() {
    const lightbox = document.getElementById('video-lightbox');
    if (lightbox) {
        lightbox.remove();
    }
}
// EFECTO EXTRA: Alerta de contingencia rápida si dan click a las advertencias
document.querySelectorAll('.soporte-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        if(index === 2) { // Si es la tarjeta 3 (el botón de respaldo)
            alert("🚨 RECUERDA: Si la pulsera física no responde, abre la app en tu cel y deja presionado el centro de la pantalla por 2 segundos.");
        }
    });
});