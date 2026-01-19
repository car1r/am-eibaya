const container = document.getElementById('background-container');

function createFloatingElement(type) {
    const element = document.createElement('div');
    element.className = 'floating-element';
    
    const startPositionX = Math.random() * window.innerWidth;
    const duration = 10 + Math.random() * 20;
    const size = 20 + Math.random() * 30;
    
    if (type === 'dollar') {
        element.innerHTML = '<span style="color: #4caf50; font-size: '+size+'px; font-weight: bold;">$</span>';
    } else if (type === 'gold') {
        element.innerHTML = '<div style="width: '+size+'px; height: '+(size*0.6)+'px; background: linear-gradient(45deg, #ffd700, #ff8c00); border-radius: 4px; box-shadow: 0 0 15px #ffd700;"></div>';
    } else if (type === 'candle') {
        const height = 40 + Math.random() * 60;
        const isGreen = Math.random() > 0.5;
        element.className += ' candle';
        element.style.height = height + 'px';
        element.style.backgroundColor = isGreen ? '#26a69a' : '#ef5350';
        element.style.width = '6px';
    }

    element.style.left = startPositionX + 'px';
    element.style.top = '-100px';
    
    container.appendChild(element);

    const animation = element.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 0 },
        { transform: 'translateY(' + (window.innerHeight + 200) + 'px) rotate(' + (Math.random() * 360) + 'deg)', opacity: 0.8 },
        { transform: 'translateY(' + (window.innerHeight + 400) + 'px) rotate(' + (Math.random() * 720) + 'deg)', opacity: 0 }
    ], {
        duration: duration * 1000,
        easing: 'linear'
    });

    animation.onfinish = () => element.remove();
}

// Create elements periodically
setInterval(() => createFloatingElement('dollar'), 1500);
setInterval(() => createFloatingElement('gold'), 2500);
setInterval(() => createFloatingElement('candle'), 2000);

// Initial burst
for(let i=0; i<10; i++) {
    setTimeout(() => {
        createFloatingElement('dollar');
        createFloatingElement('gold');
        createFloatingElement('candle');
    }, i * 300);
}

// Add mouse move effect to the card
const card = document.querySelector('.profile-card');
document.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

document.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});