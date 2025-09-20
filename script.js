// Cartas de amor para cada flor
const loveLetters = {
    1: {
        title: "💖 Nuestra Primera Sonrisa 💖",
        content: "Luciana, desde el primer día que nos conocimos, supe que eras especial. Tu sonrisa ilumina mis días como el sol ilumina las flores. Estos 2 meses han sido los más hermosos de mi vida."
    },
    2: {
        title: "🌸 Programando Juntos 🌸",
        content: "Mi amor, trabajar a tu lado es como escribir el código más hermoso del mundo. Cada línea que programamos juntos es una línea más en la historia de nuestro amor."
    },
    3: {
        title: "✨ Tus Ojos Brillan ✨",
        content: "Luciana, cuando me miras, siento que el mundo se detiene. Tus ojos son como dos estrellas que guían mi corazón hacia ti. Eres mi inspiración y mi felicidad."
    },
    4: {
        title: "💕 Mi Corazón Late Por Ti 💕",
        content: "Cada latido de mi corazón dice tu nombre, Luciana. Estos 2 meses han volado como mariposas, y espero que podamos seguir escribiendo nuestra historia de amor juntos."
    },
    5: {
        title: "🌹 Para Siempre Juntos 🌹",
        content: "Mi querida Luciana, eres la flor más hermosa en el jardín de mi vida. Prometo cuidar nuestro amor como un programador cuida su código más preciado. Te amo infinitamente."
    }
};

// Preguntas del quiz - ELIMINADO
// Ahora tenemos funciones de compartir

let currentQuestion = 0;
let isNightMode = false;
let messagesVisible = false;

// Mostrar/ocultar panel de mensajes
function toggleMessages() {
    messagesVisible = !messagesVisible;
    const panel = document.getElementById('messages-panel');
    panel.classList.toggle('active', messagesVisible);

    // Animar mensajes uno por uno
    if (messagesVisible) {
        const messages = panel.querySelectorAll('.message-item');
        messages.forEach((msg, index) => {
            setTimeout(() => {
                msg.style.animationDelay = (index * 0.1) + 's';
                msg.style.animation = 'messageSlide 0.5s ease-out forwards';
            }, index * 150);
        });
    }
}

// Sistema de compartir
function shareRamo() {
    document.getElementById('share-modal').classList.add('active');
    createFireworks();
}

function closeShare() {
    document.getElementById('share-modal').classList.remove('active');
}

function shareWhatsApp() {
    const text = "💕 ¡Mira este hermoso ramo digital que me hicieron! 🌹 Es un regalo súper especial de programadores enamorados 💖";
    const url = window.location.href;
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
}

function shareFacebook() {
    const url = window.location.href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
}

function shareTwitter() {
    const text = "💕 ¡Mira este ramo digital hecho con amor! 🌹 #AmorProgramador #RegaloDigital 💖";
    const url = window.location.href;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
}

function copyLink() {
    const url = window.location.href;

    // Método moderno para copiar al portapapeles
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(() => {
            showCopyNotification();
        });
    } else {
        // Método de respaldo para navegadores más antiguos
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
            showCopyNotification();
        } catch (err) {
            console.error('Error al copiar:', err);
        }

        textArea.remove();
    }
}

function showCopyNotification() {
    const notification = document.getElementById('copy-notification');
    notification.style.opacity = '1';
    setTimeout(() => {
        notification.style.opacity = '0';
    }, 2000);
}

// Mostrar cartas de amor
function showLoveLetter(flowerNumber) {
    const modal = document.getElementById('love-letter-modal');
    const title = document.getElementById('letter-title');
    const content = document.getElementById('letter-content');

    const letter = loveLetters[flowerNumber];
    title.textContent = letter.title;
    content.textContent = letter.content;

    modal.classList.add('active');
    createHeartBurst();
    createFireworks();
}

function closeLoveLetter() {
    document.getElementById('love-letter-modal').classList.remove('active');
}

// Sistema de quiz - ELIMINADO, reemplazado por compartir

// Modo nocturno
function toggleNightMode() {
    isNightMode = !isNightMode;
    document.body.classList.toggle('night-mode', isNightMode);

    if (isNightMode) {
        createStars();
    } else {
        document.getElementById('stars-container').innerHTML = '';
    }
}

// Crear estrellas
function createStars() {
    const starsContainer = document.getElementById('stars-container');
    starsContainer.innerHTML = '';

    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// Crear fuegos artificiales
function createFireworks() {
    const fireworksContainer = document.getElementById('fireworks-container');
    const colors = ['#ff69b4', '#ff1493', '#ffd700', '#ff6347', '#9370db', '#00fa9a'];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = Math.random() * window.innerWidth + 'px';
            firework.style.top = Math.random() * window.innerHeight + 'px';
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            fireworksContainer.appendChild(firework);

            setTimeout(() => {
                if (firework.parentNode) {
                    firework.remove();
                }
            }, 2000);
        }, i * 50);
    }
}

// Crear explosión de corazones
function createHeartBurst() {
    const heartsContainer = document.getElementById('hearts-container');
    const heartEmojis = ['💖', '💕', '💗', '💝', '💘', '❤️', '🌹'];

    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heartsContainer.appendChild(heart);

            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 8000);
        }, i * 100);
    }
}

// Crear corazones automáticos
function createAutoHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💕';
    heart.style.left = Math.random() * (window.innerWidth - 50) + 'px';
    heart.style.top = window.innerHeight + 'px';

    document.getElementById('hearts-container').appendChild(heart);

    setTimeout(() => {
        if (heart.parentNode) {
            heart.remove();
        }
    }, 8000);
}

// Inicializar efectos automáticos
setInterval(createAutoHeart, 10000);

// Crear fuegos artificiales automáticos ocasionalmente
setInterval(() => {
    if (Math.random() < 0.3) { // 30% de probabilidad cada 15 segundos
        createFireworks();
    }
}, 15000);

// Easter eggs en consola - ahora visibles en el panel
setTimeout(() => {
    console.log("💕 ¡Hola Luciana! Este ramo fue programado especialmente para ti 💕");
    console.log("🌹 Cada flor tiene una carta de amor diferente 🌹");
    console.log("🌙 Prueba el modo nocturno con estrellas");
    console.log("📱 ¡Puedes compartir este ramo con tus amigas!");
    console.log("💻 Revisa el panel de mensajes románticos");
    console.log("❤️ console.log('Te amo, Luciana Chahuayla'); ❤️");

    // Mostrar automáticamente el panel de mensajes después de 5 segundos
    setTimeout(() => {
        if (!messagesVisible) {
            toggleMessages();
            // Auto-ocultar después de 10 segundos
            setTimeout(() => {
                if (messagesVisible) {
                    toggleMessages();
                }
            }, 10000);
        }
    }, 5000);
}, 3000);

// Soporte para dispositivos táctiles
document.querySelectorAll('.flower').forEach(flower => {
    flower.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const flowerNumber = Array.from(flower.parentNode.children).indexOf(flower) + 1;
        showLoveLetter(flowerNumber);
    }, { passive: false });
});

// Cerrar modales al hacer clic fuera
document.getElementById('love-letter-modal').addEventListener('click', (e) => {
    if (e.target.id === 'love-letter-modal') {
        closeLoveLetter();
    }
});

document.getElementById('share-modal').addEventListener('click', (e) => {
    if (e.target.id === 'share-modal') {
        closeShare();
    }
});

// Atajos de teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLoveLetter();
        closeShare();
        if (messagesVisible) toggleMessages();
    }
    if (e.key === 'n' || e.key === 'N') {
        toggleNightMode();
    }
    if (e.key === 's' || e.key === 'S') {
        shareRamo();
    }
    if (e.key === 'm' || e.key === 'M') {
        toggleMessages();
    }
    // Código Konami: ↑↑↓↓←→←→BA
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    if (!window.konamiSequence) window.konamiSequence = [];
    window.konamiSequence.push(e.code);
    if (window.konamiSequence.length > konamiCode.length) {
        window.konamiSequence.shift();
    }
    if (window.konamiSequence.join(',') === konamiCode.join(',')) {
        // Easter egg especial
        document.body.style.animation = 'heartbeat 0.5s ease-in-out 10';
        createFireworks();
        createFireworks();
        setTimeout(createFireworks, 500);
        console.log("🎉 ¡CÓDIGO SECRETO ACTIVADO! 🎉");
        console.log("💖 Luciana, eres mi easter egg favorito 💖");

        // Mostrar mensaje especial
        const specialMsg = document.createElement('div');
        specialMsg.innerHTML = '🎉 ¡CÓDIGO KONAMI ACTIVADO! 🎉<br>💖 Luciana, encontraste el secreto 💖';
        specialMsg.style.cssText = `
                    position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
                    background: linear-gradient(145deg, #ff6b6b, #ff8e8e); color: white;
                    padding: 20px 30px; border-radius: 25px; text-align: center;
                    z-index: 3000; font-weight: 600; font-size: 1.2rem;
                    box-shadow: 0 20px 40px rgba(255,107,107,0.4);
                    animation: heartbeat 1s ease-in-out 5;
                `;
        document.body.appendChild(specialMsg);
        setTimeout(() => specialMsg.remove(), 5000);

        window.konamiSequence = [];
    }
});

// Mensaje especial después de 30 segundos
setTimeout(() => {
    if (Math.random() < 0.5) {
        const specialMessage = document.createElement('div');
        specialMessage.innerHTML = '💕 Luciana, espero que este ramo digital te haga sonreír tanto como tú me haces sonreír a mí 💕';
        specialMessage.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: rgba(255, 255, 255, 0.95);
                    padding: 20px 30px;
                    border-radius: 25px;
                    color: #d63384;
                    font-weight: 600;
                    text-align: center;
                    z-index: 3000;
                    max-width: 90%;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                    animation: heartbeat 2s ease-in-out infinite;
                `;
        document.body.appendChild(specialMessage);

        setTimeout(() => {
            specialMessage.style.opacity = '0';
            specialMessage.style.transform = 'translate(-50%, -50%) scale(0.8)';
            specialMessage.style.transition = 'all 1s ease';
            setTimeout(() => {
                if (specialMessage.parentNode) {
                    specialMessage.remove();
                }
            }, 1000);
        }, 5000);
    }
}, 30000);