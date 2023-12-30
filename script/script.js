const leftEye = document.querySelector('.eye.left');
const rightEye = document.querySelector('.eye.right');
let angle = 0;
setInterval(() => {
    angle += 0.1;
    const x = Math.sin(angle) * 5;
    leftEye.style.top = `${60 + x}px`;
    rightEye.style.top = `${60 + x}px`;
}, 50);