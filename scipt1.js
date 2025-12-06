let cycle;

function reset() {
    document.querySelectorAll('.light').forEach(l => l.classList.remove('active'));
}

function glowRed() {
    reset();
    document.getElementById('red').classList.add('active');
}

function glowGreen() {
    reset();
    document.getElementById('green').classList.add('active');
}

function glowYellow() {
    reset();
    document.getElementById('yellow').classList.add('active');
}

function autoCycle() {
    reset();
    setTimeout(glowRed, 0);
    setTimeout(glowGreen, 3000);
    setTimeout(glowYellow, 6000);
}

function startAuto() {
    autoCycle();
    cycle = setInterval(autoCycle, 8000);
}

startAuto();

document.getElementById('stopBtn').onclick = () => {
    clearInterval(cycle);
    glowRed();
    cycle = setInterval(glowRed, 3000);
};

document.getElementById('waitBtn').onclick = () => {
    clearInterval(cycle);
    glowYellow();
    cycle = setInterval(glowYellow, 2000);
};

document.getElementById('goBtn').onclick = () => {
    clearInterval(cycle);
    glowGreen();
    cycle = setInterval(glowGreen, 3000);
};
