const itemsDiv = document.getElementById("items");
const scoreSpan = document.getElementById("score");
const btnStart = document.getElementById("btnStart");
const btnRestart = document.getElementById("btnRestart");

let score = 100;
let penalidadeErro = 5;

const dados = {
    facil: [
        { nome: "HTML", categoria: "linguagem" },
        { nome: "CSS", categoria: "linguagem" },
        { nome: "JavaScript", categoria: "linguagem" },
        { nome: "MySQL", categoria: "relacional" },
        { nome: "MongoDB", categoria: "naorelacional" },
        { nome: "React", categoria: "framework" },
    ],
    medio: [
        { nome: "Python", categoria: "linguagem" },
        { nome: "Node.js", categoria: "framework" },
        { nome: "Angular", categoria: "framework" },
        { nome: "PostgreSQL", categoria: "relacional" },
        { nome: "Firebase", categoria: "naorelacional" },
        { nome: "PHP", categoria: "linguagem" },
    ],
    dificil: [
        { nome: "C#", categoria: "linguagem" },
        { nome: "Java", categoria: "linguagem" },
        { nome: "Ruby on Rails", categoria: "framework" },
        { nome: "Django", categoria: "framework" },
        { nome: "C++", categoria: "linguagem" },
        { nome: "Oracle DB", categoria: "relacional" },
        { nome: "MariaDB", categoria: "relacional" },
        { nome: "Redis", categoria: "naorelacional" },
        { nome: "Neo4j", categoria: "naorelacional" },
        { nome: "Flutter", categoria: "framework" },
        { nome: "Kotlin", categoria: "linguagem" },
        { nome: "Swift", categoria: "linguagem" },
        { nome: "Laravel", categoria: "framework" },
        { nome: "Express", categoria: "framework" },
        { nome: "SQLite", categoria: "relacional" },
        { nome: "Hive", categoria: "naorelacional" },
        { nome: "Cassandra", categoria: "naorelacional" },
        { nome: "Elixir", categoria: "linguagem" },
        { nome: "Spring", categoria: "framework" },
        { nome: "HBase", categoria: "naorelacional" },
        { nome: "CouchDB", categoria: "naorelacional" },
        { nome: "Rust", categoria: "linguagem" },
        { nome: "Go", categoria: "linguagem" },
        { nome: "Vue.js", categoria: "framework" },
        { nome: "SQL Server", categoria: "relacional" },
    ]
};

let nivelAtual = "facil";

// --- FUNÇÕES DE SOM ---
function playSound(frequency, duration, type = 'sine') {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
        console.log("Áudio não suportado");
    }
}

function playCorrectSound() {
    playSound(523.25, 0.2);
    setTimeout(() => playSound(659.25, 0.2), 100);
}

function playIncorrectSound() {
    playSound(220, 0.3, 'sawtooth');
}

// --- INICIAR JOGO ---
btnStart.onclick = iniciarJogo;

function iniciarJogo() {
    nivelAtual = document.getElementById("difficulty").value;

    penalidadeErro = nivelAtual === "medio" ? 10 : nivelAtual === "dificil" ? 15 : 5;

    score = 100;
    scoreSpan.innerText = score;
    itemsDiv.innerHTML = "";

    dados[nivelAtual].forEach(item => {
        let div = document.createElement("div");
        div.className = "item";
        div.innerText = item.nome;
        div.draggable = true;
        div.dataset.category = item.categoria;

        div.addEventListener("dragstart", e => {
            e.dataTransfer.setData("text", item.nome);
            e.dataTransfer.setData("category", item.categoria);
        });

        itemsDiv.appendChild(div);
    });

    document.querySelectorAll(".zone").forEach(zone => zone.innerHTML = zone.dataset.category);
}

// --- ARRASTAR E SOLTAR ---
document.querySelectorAll(".zone").forEach(zone => {
    zone.addEventListener("dragover", e => e.preventDefault());

    zone.addEventListener("drop", e => {
        e.preventDefault();
        const itemNome = e.dataTransfer.getData("text");
        const categoria = e.dataTransfer.getData("category");

        if (categoria === zone.dataset.category) {
            // Item correto → adiciona na zona
            const itemDiv = document.createElement("div");
            itemDiv.innerText = itemNome;
            itemDiv.className = "zone-item";
            itemDiv.style.backgroundColor = "#8000ff"; // roxo
            zone.appendChild(itemDiv);

            playCorrectSound();
            score += 10;

            // Remove da lista original
            for (let i = 0; i < itemsDiv.children.length; i++) {
                if (itemsDiv.children[i].innerText === itemNome) {
                    itemsDiv.children[i].remove();
                    break;
                }
            }
        } else {
            // Item errado → efeito vermelho temporário e perde pontos
            playIncorrectSound();
            score -= penalidadeErro;
            zone.style.backgroundColor = "#ff0000";
            setTimeout(() => {
                zone.style.backgroundColor = "#330033"; // volta ao roxo
            }, 500);
        }

        scoreSpan.innerText = score;

        if (itemsDiv.children.length === 0) {
            Swal.fire(`Parabéns! Você fez ${score} pontos!`);
        }
    });
});

// --- REINICIAR ---
btnRestart.addEventListener("click", () => {
    iniciarJogo();
    score = 100;
    scoreSpan.textContent = score;
});
