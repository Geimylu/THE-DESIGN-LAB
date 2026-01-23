// --- 1. EFECTOS VISUALES (Cursor y Scroll) ---

// Cursor personalizado
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Revelar secciones al hacer scroll
const reveal = () => {
    const sections = document.querySelectorAll('.reveal');
    sections.forEach(s => {
        const top = s.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) s.classList.add('active');
    });
};

window.addEventListener('scroll', reveal);
window.onload = reveal;

// --- 2. CONFIGURACIÓN DE ENVÍO (EmailJS) ---

(function() {
    // Reemplaza con tu Public Key de EmailJS (Sección Account)
    emailjs.init("muSKWv__t91zNvQi3"); 
})();

const form = document.getElementById('ultra-briefing');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Muestra un estado de "Enviando..." en el botón para feedback visual
    const btn = form.querySelector('.btn-final');
    const originalText = btn.innerHTML;
    btn.innerHTML = "Enviando visión... ✨";
    btn.disabled = true;

    // Envío a EmailJS
    // Reemplaza 'TU_SERVICE_ID' (ej. service_gmail)
    emailjs.sendForm('service_9yfk9w8', 'template_3uauo4h', this)
        .then(function() {
            console.log('¡Éxito enviado al cliente!');
            mostrarMensajeDeExito();
        }, function(error) {
            console.log('Fallo en el envío:', error);
            btn.innerHTML = originalText;
            btn.disabled = false;
            alert("Hubo un error al procesar la propuesta. Revisa tu conexión e intenta de nuevo.");
        });
});

// --- 3. INTERFAZ DE ÉXITO FINAL ---

function mostrarMensajeDeExito() {
    // Animación de salida del formulario
    form.style.transition = 'opacity 0.5s ease';
    form.style.opacity = '0';

    setTimeout(() => {
        form.innerHTML = `
            <div style="height: 80vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 20px; animation: fadeIn 1s ease forwards;">
                <h2 style="font-family: 'Playfair Display', serif; font-size: clamp(2.5rem, 5vw, 4rem); color: #B28471; margin-bottom: 20px;">¡Propuesta Recibida!</h2>
                <p style="font-size: 1.2rem; max-width: 600px; line-height: 1.6; opacity: 0.9; color: #1a1a1a;">
                    Tu visión ya está en nuestro laboratorio. Hemos enviado un correo de confirmación a tu bandeja de entrada con los siguientes pasos. ✨
                </p>
                <div style="margin-top: 50px;">
                    <a href="index.html" style="padding: 18px 45px; background: #1a1a1a; color: white; text-decoration: none; border-radius: 50px; font-weight: 600; letter-spacing: 1px; transition: transform 0.3s ease; display: inline-block;">
                        VOLVER AL INICIO
                    </a>
                </div>
            </div>
        `;
        form.style.opacity = '1';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
}