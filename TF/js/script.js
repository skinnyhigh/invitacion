document.addEventListener('DOMContentLoaded', function() {
    const envelope = document.querySelector('.envelope');
    const letter = document.querySelector('.letter');
    const horaCena = document.getElementById('hora-cena');
    
    // Animación después de 1 segundo
    setTimeout(() => {
        envelope.classList.add('open');
        typeWriter();
    }, 1000);

    // Efecto máquina de escribir
    function typeWriter() {
        const text = "20:00";
        let i = 0;
        horaCena.textContent = "";
        
        const typing = setInterval(() => {
            if (i < text.length) {
                horaCena.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typing);
                setTimeout(createConfetti, 500);
            }
        }, 200);
    }

    // Efecto confeti
    function createConfetti() {
        const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4CAF50', '#8BC34A', '#CDDC39', '#FFEB3B', '#FFC107', '#FF9800', '#FF5722'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
            confetti.style.opacity = Math.random();
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = confetti.style.width;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }
});