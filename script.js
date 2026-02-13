const container = document.querySelector('.heart-container');

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = ['❤️','💖','💘','💕'][Math.floor(Math.random()*4)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (15 + Math.random() * 25) + 'px';
    heart.style.animationDuration = (3 + Math.random() * 5) + 's';

    container.appendChild(heart);

    // ลบหัวใจหลัง animation
    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

// สร้างหัวใจแบบรัว ๆ
setInterval(createHeart, 200); // ทุก 0.2 วินาที
