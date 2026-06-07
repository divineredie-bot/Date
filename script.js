const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const successMessage = document.getElementById('successMessage');
const overlay = document.getElementById('overlay');

let attempts = 0;

function escapeNoBtn() {
    attempts++;
    
    if (attempts >= 3) {
        noBtn.style.display = 'none';
        return;
    }
    
    const scale = 1 - attempts * 0.25;
    noBtn.style.padding = `${15 * scale}px ${40 * scale}px`;
    noBtn.style.fontSize = `${16 * scale}px`;
    noBtn.style.minWidth = `${120 * scale}px`;
    
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
    noBtn.style.zIndex = '1000';
}

noBtn.addEventListener('mouseenter', escapeNoBtn);
noBtn.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    escapeNoBtn();
});
noBtn.addEventListener('touchend', e => {
    e.preventDefault();
    e.stopPropagation();
    escapeNoBtn();
});

yesBtn.addEventListener('click', () => {
    successMessage.style.display = 'block';
    overlay.style.display = 'block';
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'hearts heart-fall';
            heart.textContent = '❤️';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = '-30px';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }, i * 150);
    }
});