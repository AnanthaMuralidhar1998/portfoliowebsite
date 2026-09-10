let count = 0;
let timer;

function start() {
    if (!timer) {
        timer = setInterval(() => {
            count++;
            document.getElementById("display").innerText = count;
        }, 1000);
    }
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();
    count = 0;
    document.getElementById("display").innerText = count;
}