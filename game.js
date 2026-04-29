// --- KDC 퀴즈 게임 로직 ---
const questions = [
    {
        question: "도서관에서 '문학(소설, 시, 동화)' 책들은 KDC(한국십진분류법) 몇 번대 번호를 가질까요?",
        options: ["100번대", "300번대", "800번대", "900번대"],
        answer: 2
    },
    {
        question: "지구, 우주, 동물, 식물에 대한 책은 어떤 분야에 속할까요?",
        options: ["자연과학 (400)", "역사 (900)", "예술 (600)", "언어 (700)"],
        answer: 0
    },
    {
        question: "그림을 그리고, 음악을 듣고, 체육을 하는 것과 관련된 책의 번호는?",
        options: ["200번대", "600번대", "800번대", "000번대"],
        answer: 1
    },
    {
        question: "옛날 위인들의 이야기나 역사에 대한 책은?",
        options: ["역사 (900)", "문학 (800)", "총류 (000)", "종교 (200)"],
        answer: 0
    },
    {
        question: "컴퓨터, 백과사전처럼 여러 가지 내용이 다 섞여 있는 책들의 번호는?",
        options: ["300번대", "500번대", "700번대", "000번대"],
        answer: 3
    }
];

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
    const qText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");
    const resultMsg = document.getElementById("result-msg");
    const nextBtn = document.getElementById("next-btn");

    if(!qText) return; // Not on game page

    resultMsg.innerText = "";
    nextBtn.style.display = "none";
    optionsContainer.innerHTML = "";

    const q = questions[currentQuestionIndex];
    qText.innerText = `Q${currentQuestionIndex + 1}. ${q.question}`;

    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btnElement) {
    const q = questions[currentQuestionIndex];
    const resultMsg = document.getElementById("result-msg");
    const nextBtn = document.getElementById("next-btn");
    const options = document.querySelectorAll('.option-btn');

    options.forEach(btn => btn.disabled = true);

    if (selectedIndex === q.answer) {
        btnElement.style.backgroundColor = "#50E3C2";
        btnElement.style.color = "white";
        resultMsg.innerText = "정답입니다!";
        resultMsg.style.color = "#2b8a73";
        score += 10;
        document.getElementById("score").innerText = score;
    } else {
        btnElement.style.backgroundColor = "#F5A623";
        btnElement.style.color = "white";
        options[q.answer].style.backgroundColor = "#50E3C2";
        options[q.answer].style.color = "white";
        
        resultMsg.innerText = "틀렸습니다. 다음 문제에 도전하세요.";
        resultMsg.style.color = "#c07f12";
    }

    if (currentQuestionIndex < questions.length - 1) {
        nextBtn.style.display = "inline-block";
    } else {
        setTimeout(() => {
            alert(`퀴즈 완료! 총 점수는 ${score}점입니다.`);
        }, 500);
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

// --- 슈팅 게임 로직 ---
let canvas, ctx;
let player, bullets, enemies, gameLoop, gameActive = false;
let gameScore = 0;

const keys = {
    ArrowLeft: false,
    ArrowRight: false,
    Space: false
};

function initShootingGame() {
    canvas = document.getElementById('shootingGameCanvas');
    if(!canvas) return;
    ctx = canvas.getContext('2d');
    
    // 키 이벤트 리스너 등록
    document.addEventListener('keydown', (e) => {
        if (e.code === 'ArrowLeft') keys.ArrowLeft = true;
        if (e.code === 'ArrowRight') keys.ArrowRight = true;
        if (e.code === 'Space' && !keys.Space) {
            keys.Space = true;
            if(gameActive) shoot();
        }
        // 기본 스크롤 방지
        if (["ArrowLeft", "ArrowRight", "Space", "ArrowUp", "ArrowDown"].indexOf(e.code) > -1) {
            e.preventDefault();
        }
    });

    document.addEventListener('keyup', (e) => {
        if (e.code === 'ArrowLeft') keys.ArrowLeft = false;
        if (e.code === 'ArrowRight') keys.ArrowRight = false;
        if (e.code === 'Space') keys.Space = false;
    });

    drawInitialScreen();
}

function drawInitialScreen() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '20px "Noto Sans KR"';
    ctx.textAlign = 'center';
    ctx.fillText('게임 시작 버튼을 눌러주세요!', canvas.width / 2, canvas.height / 2);
}

function startShootingGame() {
    if (gameActive) return;
    
    player = {
        x: canvas.width / 2 - 20,
        y: canvas.height - 40,
        width: 40,
        height: 30,
        speed: 5
    };
    
    bullets = [];
    enemies = [];
    gameScore = 0;
    gameActive = true;
    document.getElementById('startGameBtn').style.display = 'none';
    
    gameLoop = setInterval(updateShootingGame, 1000 / 60); // 60 FPS
    setInterval(spawnEnemy, 1000); // 1초마다 적 생성
}

function shoot() {
    bullets.push({
        x: player.x + player.width / 2 - 2.5,
        y: player.y,
        width: 5,
        height: 15,
        speed: 7
    });
}

function spawnEnemy() {
    if (!gameActive) return;
    
    enemies.push({
        x: Math.random() * (canvas.width - 30),
        y: -30,
        width: 30,
        height: 30,
        speed: 2 + Math.random() * 2 // 떨어지는 속도 랜덤
    });
}

function updateShootingGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 플레이어 이동
    if (keys.ArrowLeft && player.x > 0) player.x -= player.speed;
    if (keys.ArrowRight && player.x < canvas.width - player.width) player.x += player.speed;
    
    // 플레이어 그리기 (간단한 우주선 형태)
    ctx.fillStyle = '#50E3C2';
    ctx.beginPath();
    ctx.moveTo(player.x + player.width / 2, player.y);
    ctx.lineTo(player.x + player.width, player.y + player.height);
    ctx.lineTo(player.x, player.y + player.height);
    ctx.fill();
    
    // 총알 이동 및 그리기
    ctx.fillStyle = '#F5A623';
    for (let i = 0; i < bullets.length; i++) {
        bullets[i].y -= bullets[i].speed;
        ctx.fillRect(bullets[i].x, bullets[i].y, bullets[i].width, bullets[i].height);
        
        // 화면 밖으로 나간 총알 제거
        if (bullets[i].y < 0) {
            bullets.splice(i, 1);
            i--;
        }
    }
    
    // 적 이동 및 그리기 (책벌레)
    ctx.fillStyle = '#D0021B'; // 붉은색 책벌레
    for (let i = 0; i < enemies.length; i++) {
        enemies[i].y += enemies[i].speed;
        
        // 둥근 벌레 모양
        ctx.beginPath();
        ctx.arc(enemies[i].x + enemies[i].width/2, enemies[i].y + enemies[i].height/2, enemies[i].width/2, 0, Math.PI*2);
        ctx.fill();
        
        // 플레이어와 충돌 (게임 오버)
        if (enemies[i].y + enemies[i].height > player.y &&
            enemies[i].x < player.x + player.width &&
            enemies[i].x + enemies[i].width > player.x) {
            gameOver();
            return;
        }
        
        // 화면 아래로 나간 적 제거
        if (enemies[i].y > canvas.height) {
            enemies.splice(i, 1);
            i--;
        }
    }
    
    // 충돌 감지 (총알과 적)
    for (let i = 0; i < bullets.length; i++) {
        for (let j = 0; j < enemies.length; j++) {
            if (bullets[i] && enemies[j]) {
                if (bullets[i].x < enemies[j].x + enemies[j].width &&
                    bullets[i].x + bullets[i].width > enemies[j].x &&
                    bullets[i].y < enemies[j].y + enemies[j].height &&
                    bullets[i].y + bullets[i].height > enemies[j].y) {
                    
                    // 충돌 발생
                    bullets.splice(i, 1);
                    enemies.splice(j, 1);
                    gameScore += 10;
                    i--;
                    break;
                }
            }
        }
    }
    
    // 점수 표시
    ctx.fillStyle = '#FFF';
    ctx.font = '16px "Noto Sans KR"';
    ctx.textAlign = 'left';
    ctx.fillText(`점수: ${gameScore}`, 10, 20);
}

function gameOver() {
    gameActive = false;
    clearInterval(gameLoop);
    
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#FFF';
    ctx.font = '30px "Noto Sans KR"';
    ctx.textAlign = 'center';
    ctx.fillText('게임 오버!', canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = '20px "Noto Sans KR"';
    ctx.fillText(`최종 점수: ${gameScore}`, canvas.width / 2, canvas.height / 2 + 20);
    
    const btn = document.getElementById('startGameBtn');
    btn.innerText = '다시 시작';
    btn.style.display = 'inline-block';
}

// 초기화
window.onload = () => {
    loadQuestion();
    initShootingGame();
};
