let moves = [];
let delay = 700;

function hanoi(n, from, to, aux) {
    if (n === 0) return;
    hanoi(n - 1, from, aux, to);
    moves.push([from, to]);
    hanoi(n - 1, aux, to, from);
}

function start() {
    moves = [];

    document.getElementById("A").innerHTML = '<div class="rod"></div><p>Source</p>';
    document.getElementById("B").innerHTML = '<div class="rod"></div><p>Auxiliary</p>';
    document.getElementById("C").innerHTML = '<div class="rod"></div><p>Destination</p>';

    let n = parseInt(document.getElementById("diskCount").value);

    for (let i = n; i >= 1; i--) {
        let disk = document.createElement("div");
        disk.className = `disk disk${i}`;
        disk.style.bottom = `${(n - i) * 22}px`;
        document.getElementById("A").appendChild(disk);
    }

    hanoi(n, "A", "C", "B");
    animateMoves();
}

function animateMoves() {
    if (moves.length === 0) return;

    let [from, to] = moves.shift();
    let fromTower = document.getElementById(from);
    let toTower = document.getElementById(to);

    let disks = fromTower.querySelectorAll(".disk");
    let disk = disks[disks.length - 1];

    let height = toTower.querySelectorAll(".disk").length;
    disk.style.bottom = `${height * 22}px`;
    toTower.appendChild(disk);

    setTimeout(animateMoves, delay);
}
