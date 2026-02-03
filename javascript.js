const countdownEl = document.getElementById('countdown');
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const canvas = document.getElementById('treeCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// 1. COUNTDOWN SYSTEM
let count = 3;
const timer = setInterval(() => {
    count--;
    if (count > 0) {
        countdownEl.innerText = count;
    } else {
        clearInterval(timer);
        countdownEl.classList.add('hidden');
        startTreeBloom();
    }
}, 1000);

// 2. STABLE TREE BLOOM
function startTreeBloom() {
    document.getElementById('bloom-message').classList.remove('hidden');
    drawBranch(canvas.width / 2, canvas.height, -90, 10, 100);
    
    // Move to Puzzle after 6 seconds
    setTimeout(() => {
        page1.classList.remove('active');
        page2.classList.add('active');
    }, 6000);
}

function drawBranch(x, y, angle, depth, len) {
    if (depth === 0) return;

    const x2 = x + Math.cos(angle * Math.PI / 180) * len;
    const y2 = y + Math.sin(angle * Math.PI / 180) * len;

    ctx.strokeStyle = depth < 3 ? '#ff8fa3' : '#800f2f'; // Blooms turn pink
    ctx.lineWidth = depth;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    setTimeout(() => {
        drawBranch(x2, y2, angle - 20, depth - 1, len * 0.8);
        drawBranch(x2, y2, angle + 20, depth - 1, len * 0.8);
    }, 100); // Small delay makes it look like it's growing naturally
}


