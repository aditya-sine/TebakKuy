/* --- SCRIPT.JS FINAL VERSION (ULTIMATE) --- */

// --- DATABASE SOAL LENGKAP (GABUNGAN SEMUA KATEGORI) ---
const rawQuestions = [
    // --- PAKET 1: ORIGINAL & FIX ---
    { 
        q: "Kenapa zombie kalau nyerang bareng-bareng?", 
        opts: ["Biar rame", "Takut sendirian", "Karena kalau sendiri namanya zomblo", "Lagi reuni"],
        a: 2, emoji: "🧟" 
    },
    { 
        q: "Cecak, cecak apa yang bisa bikin mati?", 
        opts: ["Cecak ketimpa lemari", "Cecak digigit ular", "Cecak napas liat senyum kamu", "Cecak keselek batako"],
        a: 2, emoji: "🦎" 
    },
    { 
        q: "Kenapa dokter bedah saat operasi selalu memakai masker?", 
        opts: ["Biar kelihatan profesional", "Menghindari bau ruang operasi", "Supaya kalau gagal, nggak dikenali pasien", "Biar nggak ketularan jomblo"],
        a: 2, emoji: "😷" 
    },
    { 
        q: "Hewan apa yang suka bohong?", 
        opts: ["Kucing", "Anjing", "Ular", "PHPanda"], 
        a: 3, emoji: "🐼"
    },
    { 
        q: "Kenapa dalang selalu bawa keris pas pertunjukan wayang?",
        opts: ["Buat jaga diri", "Aksesori wajib", "Karena kalau bawa kompor, istrinya gak bisa masak", "Biar sakti"],
        a: 2, emoji: "🧠" // FIX: Jawaban lucu (indeks 2)
    },
    { 
        q: "Kenapa senyum kamu itu berbahaya?", 
        opts: ["Karena manis", "Karena bikin salah fokus", "Karena nyebar virus senang", "Semua benar"], 
        a: 3, emoji: "😊" // FIX: Jawaban gombal maut (indeks 3)
    },
    { 
        q: "Cermin, cermin apa yang bikin senyum?", 
        opts: ["Cermin kamar", "Cermin mobil", "Cermin toko", "Cermin pas lihat kamu"], 
        a: 3, emoji: "🪞" 
    },
    { 
        q: "Tiang, tiang apa yang paling enak?", 
        opts: ["Tiang listrik", "Tiang bendera", "Tiang-tiang mikirin kamu", "Tiang jemuran tetangga"], 
        a: 2, emoji: "💈" 
    },

    // --- PAKET 2: GOMBAL MAUT ---
    { 
        q: "Apa bedanya kamu sama modem?", 
        opts: ["Modem bikin lemot", "Modem terkoneksi internet, kamu terkoneksi hatiku", "Sama-sama panas", "Modem bisa rusak"],
        a: 1, emoji: "📶" 
    },
    { 
        q: "Kopi, kopi apa yang paling manis?", 
        opts: ["Kopi susu gula aren", "Kopilih aku jadi pasanganmu", "Kopi luwak", "Kopi tubruk"],
        a: 1, emoji: "☕" 
    },
    { 
        q: "Bis, bis apa yang paling membahagiakan?", 
        opts: ["Bis kota", "Biskuit", "Bis-a menikah sama kamu", "Bis antar kota"],
        a: 2, emoji: "🚌" 
    },
    { 
        q: "Kipas, kipas apa yang paling ditunggu cewek?", 
        opts: ["Kipas angin", "Kipastian", "Kipas sate", "Kipasan duit"],
        a: 1, emoji: "🌬️" 
    },
    { 
        q: "Awan, awan apa yang bikin seneng?", 
        opts: ["Awan Cerah", "Awanna be with you", "Awan Kinton", "Awannya mendung tapi ada kamu"],
        a: 1, emoji: "☁️" 
    },
    { 
        q: "Cuka, cuka apa yang paling manis?", 
        opts: ["Cuka apel", "Cuka pempek", "Cuka sama kamu (Suka sama kamu)", "Cuka dapur"],
        a: 2, emoji: "🍶" 
    },
    { 
        q: "Tinta, tinta apa yang tidak bisa luntur?", 
        opts: ["Tinta permanen", "Tinta cumi", "Tintaku padamu", "Tinta stempel"],
        a: 2, emoji: "🖋️" 
    },

    // --- PAKET 3: LOGIKA RECEH ---
    { 
        q: "Seorang pria terjebak di gedung terbakar. Pintu 1 api, Pintu 2 pembunuh, Pintu 3 singa tak makan 3 tahun. Lewat mana?", 
        opts: ["Pintu 1", "Pintu 2", "Pintu 3", "Diam di tempat"],
        a: 2, emoji: "🦁" 
    },
    { 
        q: "Jika merebus 1 telur butuh 10 menit, berapa lama merebus 5 telur bersamaan?", 
        opts: ["50 menit", "10 menit", "5 menit", "25 menit"],
        a: 1, emoji: "🥚" 
    },
    { 
        q: "Benda apa yang milikmu, tapi lebih sering dipakai orang lain?", 
        opts: ["Uang", "Baju", "Nama", "Hape"],
        a: 2, emoji: "🏷️" 
    },
    { 
        q: "Apa yang selalu datang, tapi tidak pernah sampai?", 
        opts: ["Jodoh", "Paket kurir", "Gaji", "Besok"],
        a: 3, emoji: "📅" 
    },
    { 
        q: "Bapaknya Roni punya 3 anak: Satu, Dua. Siapa nama anak ketiga?", 
        opts: ["Tiga", "Budi", "Roni", "Empat"],
        a: 2, emoji: "👦" 
    },
    { 
        q: "Apa yang naik tapi nggak bisa turun?", 
        opts: ["Tangga", "Gaji", "Umur", "Pesawat"],
        a: 2, emoji: "👴" 
    },
    { 
        q: "Ada 1 kg kapuk dan 1 kg besi. Dijatuhkan ke kaki, mana yang lebih sakit?", 
        opts: ["Besi", "Kapuk", "Sama saja", "Kaki-nya"],
        a: 3, emoji: "🦶" 
    },
    { 
        q: "Benda apa yang dipotong malah semakin tinggi?", 
        opts: ["Tali", "Celana panjang", "Rambut", "Tiang bendera"],
        a: 1, emoji: "👖" 
    },
    { 
        q: "Kata apa yang jika dibaca terbalik menjadi rusak?", 
        opts: ["KASUR", "RUSAK", "KOPI", "BATU"],
        a: 0, emoji: "🛏️" 
    },
    { 
        q: "Pintu apa yang didorong sepuluh orang pun tidak akan terbuka?", 
        opts: ["Pintu besi", "Pintu hati", "Pintu yang ada tulisan 'TARIK'", "Pintu terkunci"],
        a: 2, emoji: "🚪" 
    },

    // --- PAKET 4: LUCU NGAKAK ---
    { 
        q: "Kenapa nyamuk bunyinya 'nging nging'?", 
        opts: ["Lagi nyanyi", "Karena ngisep darah, kalau ngisep bensin bunyinya 'brum brum'", "Meniru lebah", "Suara sayap"],
        a: 1, emoji: "🦟" 
    },
    { 
        q: "Buah, buah apa yang durhaka?", 
        opts: ["Melon Kundang", "Buah simalakama", "Jambu monyet", "Durian runtuh"],
        a: 0, emoji: "🍈" 
    },
    { 
        q: "Hewan apa yang paling hening?", 
        opts: ["Kura-kura", "Ikan", "Semut-a diem", "Kucing tidur"],
        a: 2, emoji: "🤫" 
    },
    { 
        q: "Penyanyi luar negeri yang suka sepedaan?", 
        opts: ["Justin Bibir", "Selena Gowes", "Ariana Grende", "Taylor Sweet"], 
        a: 1, emoji: "🚲" 
    },
    { 
        q: "Kenapa di keyboard komputer ada tulisan 'ENTER'?", 
        opts: ["Biar keren", "Singkatan English", "Karena kalau 'ENTAR', programnya gak jalan-jalan", "Memang dari sananya"],
        a: 2, emoji: "⌨️" 
    },
    { 
        q: "Sayur, sayur apa yang bisa nelpon?", 
        opts: ["Wortel", "Kol", "Bro-call-i", "Bayam"],
        a: 1, emoji: "📞" 
    },
    { 
        q: "Kenapa superman baju lambangnya huruf 'S'?", 
        opts: ["Karena Superman", "Kalau 'M' jadi Mas-mas jawa", "Kalau 'XL' kegedean", "Singkatan Super"],
        a: 2, emoji: "🦸" 
    },
    { 
        q: "Kenapa pohon kelapa di depan rumah harus ditebang?", 
        opts: ["Menghalangi jalan", "Takut tumbang", "Soalnya kalau dicabut berat", "Biar terang"],
        a: 2, emoji: "🌴" 
    },
    { 
        q: "Sapi, sapi apa yang bisa nempel di tembok?", 
        opts: ["Sapiderman", "Sapi lem", "Stiker sapi", "Sapi cicak"],
        a: 0, emoji: "🐄" 
    },
    { 
        q: "Kecil, item, keringetan. Apa hayo?", 
        opts: ["Semut lagi push-up", "Kecoa lari", "Lalat olahraga", "Orang-orangan sawah"],
        a: 0, emoji: "🐜" 
    },

    // --- PAKET 5: ABSURD LEVEL DEWA ---
    { 
        q: "Kenapa mayat dibungkus kain putih?", 
        opts: ["Biar seram", "Supaya suci", "Kalau pakai kain batik ntar dikira mau kondangan", "Sudah tradisi"],
        a: 2, emoji: "👻" 
    },
    { 
        q: "Kenapa ayam kalau berkokok matanya merem?", 
        opts: ["Karena silau", "Sudah hafal teksnya", "Menghayati lagu", "Ngantuk berat"],
        a: 1, emoji: "🐓" 
    },
    { 
        q: "Kenapa di rel kereta api ditaruh batu kerikil?", 
        opts: ["Biar keretanya nggak sakit", "Hiasan doang", "Supaya kuat", "Soalnya kalau ditaruh roti nanti dimakan semut"],
        a: 3, emoji: "🚂" 
    },
    { 
        q: "Kenapa kambing baunya nggak enak?", 
        opts: ["Karena jarang mandi", "Karena makannya rumput", "Karena keteknya ada 4", "Takdir Ilahi"],
        a: 2, emoji: "🐐" 
    },
    { 
        q: "Telur, telur apa yang paling sangar?", 
        opts: ["Telur dadar", "Telur mata sapi", "Telur buaya", "Telur asin (Ada tatonya)"],
        a: 3, emoji: "🥚" 
    },
    { 
        q: "Apa persamaannya tukang soto sama tukang sate?", 
        opts: ["Sama-sama enak", "Sama-sama cari uang", "Sama-sama nggak jual nasi goreng", "Sama-sama pakai gerobak"],
        a: 2, emoji: "🍡" 
    },
    { 
        q: "Gajah, gajah apa yang belalainya pendek?", 
        opts: ["Gajah kecil", "Gajah pesek", "Gajah duduk", "Gajah Afrika"],
        a: 1, emoji: "🐘" 
    },
    { 
        q: "Apa bahasa Cinanya 'anak kecil terpeleset'?", 
        opts: ["Ching Thau Pao", "Licin Tong", "Sakit Aww", "Jatuh Cing"],
        a: 1, emoji: "🤕" 
    },
    { 
        q: "Lampu, lampu apa yang kalau dipecahin keluar orangnya?", 
        opts: ["Lampu Aladin", "Lampu taman", "Lampu tetangga", "Lampu merah"],
        a: 2, emoji: "💡" 
    },
    { 
        q: "Huruf apa yang paling kedinginan?", 
        opts: ["Huruf B", "Huruf I", "Huruf Z", "Huruf S"],
        a: 0, emoji: "🥶" 
    },
    { 
        q: "Kenapa matahari tenggelam?", 
        opts: ["Karena ngantuk", "Karena nggak bisa berenang", "Dipanggil ibunya", "Bumi berputar"],
        a: 1, emoji: "🌅" 
    },
    { 
        q: "Siapa yang potong rambut tiap hari tapi tidak botak-botak?", 
        opts: ["Tukang pangkas rambut", "Orang sakti", "Pesulap merah", "Dedy Corbuzier"],
        a: 0, emoji: "💇‍♂️" 
    }
];

// --- GAME STATE ---
const STATE = {
    score: 0,
    index: 0,
    questions: [],
    streak: 0,
    maxQuestions: 20, // Menampilkan 20 soal per sesi (bisa diubah)
    timer: null,
    timeLeft: 15,
    soundOn: true
};

// --- AUDIO ENGINE ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSfx(type) {
    if (!STATE.soundOn) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'correct') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
    } else if (type === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(50, now + 0.3);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
    } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, now);
        gainNode.gain.setValueAtTime(0.05, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
    } else if (type === 'win') {
        playNote(523.25, 0, 0.1); 
        playNote(659.25, 0.1, 0.1); 
        playNote(783.99, 0.2, 0.2); 
        playNote(1046.50, 0.4, 0.4); 
    }
}

function playNote(freq, delay, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.value = freq;
    osc.type = 'square';
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + delay + duration);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + duration);
}

function toggleSound() {
    STATE.soundOn = !STATE.soundOn;
    document.getElementById('sound-icon').innerText = STATE.soundOn ? '🔊' : '🔇';
}

// --- DOM HELPER ---
const getEl = (id) => document.getElementById(id);

// --- BACKGROUND FLOATING ITEMS ---
const emojis = ['🍌', '🤪', '🍕', '⭐', '❓', '🤡', '🤣', '💣', '💥'];
const shapes = ['shape-circle', 'shape-square', 'shape-triangle'];
const bgContainer = getEl('bg-elements');

// Reset container untuk mencegah duplikasi jika reload
bgContainer.innerHTML = '';

for(let i=0; i<15; i++) {
    const el = document.createElement('div');
    el.className = 'float-item';
    
    if (Math.random() > 0.5) {
        el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        el.classList.add('float-emoji');
    } else {
        el.classList.add(shapes[Math.floor(Math.random() * shapes.length)]);
    }

    el.style.left = Math.random() * 100 + '%';
    el.style.animationDuration = (Math.random() * 15 + 10) + 's';
    el.style.animationDelay = (Math.random() * 10) + 's';
    bgContainer.appendChild(el);
}

// --- CORE GAME LOGIC ---
function switchScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    getEl(id).classList.add('active');
}

function startGame() {
    STATE.score = 0;
    STATE.index = 0;
    STATE.streak = 0;
    // Mengacak soal dari database lengkap dan mengambil sesuai maxQuestions
    STATE.questions = [...rawQuestions].sort(() => 0.5 - Math.random()).slice(0, STATE.maxQuestions);
    
    const canvas = getEl('confetti');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0,0, canvas.width, canvas.height);

    playSfx('pop');
    switchScreen('screen-game');
    loadQuestion();
}

function loadQuestion() {
    if (STATE.index >= STATE.questions.length) {
        endGame();
        return;
    }

    const q = STATE.questions[STATE.index];
    getEl('q-indicator').innerText = `${STATE.index + 1}/${STATE.questions.length}`;
    getEl('score-display').innerText = STATE.score;
    getEl('q-text').innerText = q.q;
    getEl('mascot-game').innerText = q.emoji || "🤔";

    const optsContainer = getEl('options-container');
    optsContainer.innerHTML = '';
    
    q.opts.forEach((optText, idx) => {
        const btn = document.createElement('div');
        btn.className = 'option-btn';
        btn.innerHTML = `<span>${optText}</span>`;
        btn.onclick = () => checkAnswer(idx, q.a, btn);
        optsContainer.appendChild(btn);
    });

    const comboBadge = getEl('combo-badge');
    if (STATE.streak > 1) {
        comboBadge.innerText = `COMBO x${STATE.streak}! 🔥`;
        comboBadge.classList.add('show');
    } else {
        comboBadge.classList.remove('show');
    }

    startTimer();
}

function startTimer() {
    clearInterval(STATE.timer);
    STATE.timeLeft = 15;
    const timerBar = getEl('timer-bar');
    timerBar.className = 'timer-bar';
    timerBar.style.width = '100%';
    timerBar.classList.remove('danger');
    
    STATE.timer = setInterval(() => {
        STATE.timeLeft -= 0.1;
        const pct = (STATE.timeLeft / 15) * 100;
        timerBar.style.width = `${pct}%`;

        if (STATE.timeLeft < 5) timerBar.classList.add('danger');

        if (STATE.timeLeft <= 0) {
            clearInterval(STATE.timer);
            handleTimeOut();
        }
    }, 100);
}

function handleTimeOut() {
    playSfx('wrong');
    showFeedback("WAKTU HABIS!", false);
    STATE.streak = 0;
    disableButtons();
    
    setTimeout(() => {
        STATE.index++;
        loadQuestion();
    }, 1500);
}

function disableButtons() {
    const btns = getEl('options-container').children;
    for(let b of btns) b.style.pointerEvents = 'none';
}

function checkAnswer(selected, correct, btn) {
    clearInterval(STATE.timer);
    disableButtons();

    const isCorrect = selected === correct;
    const allBtns = getEl('options-container').children;

    if (isCorrect) {
        btn.classList.add('correct');
        btn.innerHTML += ' ✅';
        STATE.streak++;
        
        const bonus = Math.floor(STATE.timeLeft);
        const streakBonus = (STATE.streak - 1) * 10;
        const points = 20 + streakBonus + bonus;
        
        STATE.score += points;
        playSfx('correct');
        getEl('mascot-game').innerText = "🤩";
        showFeedback("MANTAP!", true, `+${points} Poin`);
    } else {
        btn.classList.add('wrong');
        btn.innerHTML += ' ❌';
        if(allBtns[correct]) allBtns[correct].classList.add('correct');
        
        STATE.streak = 0;
        playSfx('wrong');
        getEl('mascot-game').innerText = "😵";
        showFeedback("YAH SALAH!", false);
    }

    setTimeout(() => {
        STATE.index++;
        loadQuestion();
    }, 1500);
}

function showFeedback(text, isGood, subtext = "") {
    const overlay = getEl('feedback-popup');
    overlay.style.backgroundColor = isGood ? 'var(--white)' : 'var(--dark)';
    overlay.style.color = isGood ? 'var(--dark)' : 'var(--white)';
    overlay.style.borderColor = isGood ? 'var(--success)' : 'var(--danger)';
    
    overlay.innerHTML = `${text}<span style="color:${isGood ? 'var(--success)' : 'var(--danger)'}">${subtext}</span>`;
    overlay.classList.add('show');
    setTimeout(() => overlay.classList.remove('show'), 1000);
}

function endGame() {
    playSfx('win');
    switchScreen('screen-result');
    
    let temp = 0;
    const final = STATE.score;
    const el = getEl('final-score');
    const step = Math.ceil(final / 50);
    
    if (final === 0) el.innerText = 0;
    else {
        const anim = setInterval(() => {
            temp += step;
            if (temp >= final) {
                temp = final;
                clearInterval(anim);
                triggerConfetti();
            }
            el.innerText = temp;
        }, 20);
    }

    const msgEl = getEl('result-msg');
    if (final > 300) {
        msgEl.innerText = "SULTAN RECEH 👑 Lawakanmu resmi naik kelas elit!";
    } else if (final > 150) {
        msgEl.innerText = "GOKIL 😂 Bakat recehmu mulai bikin orang ketagihan!";
    } else {
        msgEl.innerText = "Hmm 🤔 Masih anget… coba isi ulang micin dulu!";
    }
}

// --- CONFETTI EFFECT ---
function triggerConfetti() {
    const canvas = getEl('confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];
    const colors = ['#feca57', '#ff6b6b', '#54a0ff', '#1dd1a1'];
    
    for(let i=0; i<150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            vx: Math.random() * 4 - 2,
            vy: Math.random() * 4 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 10 + 5,
            rotation: Math.random() * 360
        });
    }

    function render() {
        ctx.clearRect(0,0, canvas.width, canvas.height);
        let active = false;
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += 5;
            if (p.y < canvas.height) active = true;
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            ctx.strokeStyle = 'black';
            ctx.lineWidth = 1;
            ctx.strokeRect(-p.size/2, -p.size/2, p.size, p.size);
            ctx.restore();
        });
        
        if (active) requestAnimationFrame(render);
    }
    render();
}
