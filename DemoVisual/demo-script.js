// 🎯 Script de Demo Automatizada - Sistema de Capacitación
// Este script automatiza la presentación de la demo

class DemoAutomation {
    constructor() {
        this.currentStep = 0;
        this.steps = [
            {
                name: 'Introducción',
                duration: 3000,
                action: () => this.showIntroduction()
            },
            {
                name: 'Página Principal',
                duration: 4000,
                action: () => this.showMainPage()
            },
            {
                name: 'Reproducción de Video',
                duration: 5000,
                action: () => this.showVideoPlayback()
            },
            {
                name: 'Video Completado',
                duration: 3000,
                action: () => this.showVideoCompleted()
            },
            {
                name: 'Formulario de Quiz',
                duration: 6000,
                action: () => this.showQuizForm()
            },
            {
                name: 'Envío de Respuestas',
                duration: 3000,
                action: () => this.showSubmission()
            },
            {
                name: 'Email de Confirmación',
                duration: 4000,
                action: () => this.showEmailConfirmation()
            },
            {
                name: 'Características Técnicas',
                duration: 5000,
                action: () => this.showTechnicalFeatures()
            }
        ];
    }

    // Iniciar la demo
    start() {
        console.log('🎬 Iniciando Demo Automatizada...');
        this.showDemoControls();
        this.runStep();
    }

    // Mostrar controles de la demo
    showDemoControls() {
        const controls = document.createElement('div');
        controls.id = 'demo-controls';
        controls.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(0,0,0,0.8);
                color: white;
                padding: 15px;
                border-radius: 10px;
                z-index: 1000;
                font-family: Arial, sans-serif;
            ">
                <h3>🎯 Demo Controls</h3>
                <div>Paso: <span id="current-step">1</span> / ${this.steps.length}</div>
                <div>Tiempo: <span id="time-remaining">0</span>s</div>
                <button onclick="demo.pause()" style="margin: 5px; padding: 5px 10px;">⏸️ Pausar</button>
                <button onclick="demo.resume()" style="margin: 5px; padding: 5px 10px;">▶️ Continuar</button>
                <button onclick="demo.restart()" style="margin: 5px; padding: 5px 10px;">🔄 Reiniciar</button>
            </div>
        `;
        document.body.appendChild(controls);
    }

    // Ejecutar paso actual
    runStep() {
        if (this.currentStep >= this.steps.length) {
            this.finish();
            return;
        }

        const step = this.steps[this.currentStep];
        console.log(`🎬 Ejecutando: ${step.name}`);
        
        // Actualizar controles
        document.getElementById('current-step').textContent = this.currentStep + 1;
        
        // Ejecutar acción del paso
        step.action();
        
        // Contador regresivo
        let timeLeft = step.duration / 1000;
        const timer = setInterval(() => {
            timeLeft--;
            document.getElementById('time-remaining').textContent = timeLeft;
            
            if (timeLeft <= 0) {
                clearInterval(timer);
                this.currentStep++;
                this.runStep();
            }
        }, 1000);
        
        // Pausar si es necesario
        if (this.isPaused) {
            clearInterval(timer);
        }
    }

    // Mostrar introducción
    showIntroduction() {
        this.showScreen('inicio');
        this.highlightElement('.header', 'Este es el sistema de capacitación con video y evaluación interactiva');
    }

    // Mostrar página principal
    showMainPage() {
        this.showScreen('inicio');
        this.highlightElement('.video-player', 'El usuario ve el video de capacitación con seguimiento de tiempo');
        this.simulateVideoProgress();
    }

    // Simular progreso del video
    simulateVideoProgress() {
        const progressBar = document.querySelector('.progress-fill');
        let progress = 0;
        const interval = setInterval(() => {
            progress += 2;
            progressBar.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
            }
        }, 100);
    }

    // Mostrar reproducción de video
    showVideoPlayback() {
        this.showScreen('inicio');
        this.highlightElement('.video-controls', 'Controles de reproducción y seguimiento de tiempo');
    }

    // Mostrar video completado
    showVideoCompleted() {
        this.showScreen('video');
        this.highlightElement('.btn-success', 'Una vez completado el video, aparece el botón del quiz');
    }

    // Mostrar formulario de quiz
    showQuizForm() {
        this.showScreen('quiz');
        this.highlightElement('.question', 'Formulario de evaluación con preguntas personalizables');
        this.simulateQuizCompletion();
    }

    // Simular completado del quiz
    simulateQuizCompletion() {
        const questions = document.querySelectorAll('.question');
        let currentQuestion = 0;
        
        const interval = setInterval(() => {
            if (currentQuestion < questions.length) {
                this.highlightElement(questions[currentQuestion], `Pregunta ${currentQuestion + 1}`);
                currentQuestion++;
            } else {
                clearInterval(interval);
            }
        }, 1000);
    }

    // Mostrar envío
    showSubmission() {
        this.showScreen('quiz');
        this.highlightElement('.btn-success', 'Envío de respuestas al administrador');
    }

    // Mostrar confirmación de email
    showEmailConfirmation() {
        this.showScreen('email');
        this.highlightElement('.email-preview', 'Email automático con resultados detallados');
    }

    // Mostrar características técnicas
    showTechnicalFeatures() {
        this.showScreen('caracteristicas');
        this.highlightElement('.grid', 'Características técnicas del sistema');
    }

    // Finalizar demo
    finish() {
        console.log('🎉 Demo completada');
        this.showScreen('caracteristicas');
        this.showMessage('¡Demo completada! El sistema está listo para implementación.');
    }

    // Utilidades
    showScreen(screenId) {
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => screen.classList.add('hidden'));
        document.getElementById(screenId).classList.remove('hidden');
    }

    highlightElement(selector, message) {
        const element = document.querySelector(selector);
        if (element) {
            element.style.boxShadow = '0 0 20px #3B82F6';
            element.style.border = '2px solid #3B82F6';
            
            // Mostrar mensaje
            this.showMessage(message);
            
            setTimeout(() => {
                element.style.boxShadow = '';
                element.style.border = '';
            }, 2000);
        }
    }

    showMessage(message) {
        // Crear o actualizar mensaje
        let messageDiv = document.getElementById('demo-message');
        if (!messageDiv) {
            messageDiv = document.createElement('div');
            messageDiv.id = 'demo-message';
            messageDiv.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(59, 130, 246, 0.9);
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                z-index: 1000;
                font-family: Arial, sans-serif;
                font-weight: bold;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            `;
            document.body.appendChild(messageDiv);
        }
        
        messageDiv.textContent = message;
        messageDiv.style.opacity = '1';
        
        setTimeout(() => {
            messageDiv.style.opacity = '0';
        }, 3000);
    }

    // Controles
    pause() {
        this.isPaused = true;
        console.log('⏸️ Demo pausada');
    }

    resume() {
        this.isPaused = false;
        console.log('▶️ Demo resumida');
        this.runStep();
    }

    restart() {
        this.currentStep = 0;
        this.isPaused = false;
        console.log('🔄 Demo reiniciada');
        this.runStep();
    }
}

// Inicializar demo cuando se carga la página
let demo;
document.addEventListener('DOMContentLoaded', function() {
    demo = new DemoAutomation();
    
    // Botón para iniciar demo automática
    const startButton = document.createElement('button');
    startButton.innerHTML = '🎬 Iniciar Demo Automatizada';
    startButton.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%);
        color: white;
        border: none;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    startButton.onclick = () => demo.start();
    document.body.appendChild(startButton);
});

// Función global para mostrar pantallas manualmente
function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
    
    // Actualizar navegación
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
} 