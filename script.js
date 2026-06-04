// ===== NAVIGATION =====
let currentPage = 'home';
function navigate(page) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  const section = document.getElementById(page);
  if (section) { section.classList.add('active'); window.scrollTo(0,0); }
  document.querySelectorAll('[data-page]').forEach(a => a.classList.remove('active'));
  document.querySelectorAll(`[data-page="${page}"]`).forEach(a => a.classList.add('active'));
  currentPage = page;
  setTimeout(initFadeIn, 50);
  return false;
}

function toggleDark() {
  const html = document.documentElement;
  const isDark = html.dataset.theme === 'dark';
  html.dataset.theme = isDark ? 'light' : 'dark';
  document.querySelector('.btn-dark:not(.hamburger)').textContent = isDark ? '🌙' : '☀️';
  const heroImage = document.getElementById('heroImage');
  heroImage.src = isDark ? 'asets/yesus2.png' : 'asets/yesus-dark.png';
}

function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ===== FADE IN =====
function initFadeIn() {
  document.querySelectorAll('.fade-in').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) el.classList.add('visible');
  });
}
window.addEventListener('scroll', initFadeIn);
setTimeout(initFadeIn, 100);
setTimeout(initFadeIn, 500);

// ===== PEOPLE DATA =====
const people = [
  { name:'Helen Christanti Irata', role:'Ketua Umum', cat:'umum', initials:'HI', col:'red', img:'asets/id/Ketum.jpg' },
  { name:'Benedictus Christiano Irawan', role:'General Manager Medkom', cat:'umum', initials:'BI', col:'gold', img:'asets/id/GM Medkom.jpg' },
  { name:'Calvin Eduardo Prijono', role:'General Manager Liturgi', cat:'umum', initials:'CP', col:'red', img:'asets/id/GM Liturgi.jpg' },
  { name:'Hans Hendyanto', role:'General Manager Perlengkapan', cat:'umum', initials:'HH', col:'gold', img:'asets/id/GM Perkap.jpg' },
  { name:'Patricia Pulchra Yuwana', role:'General Manager Bisnis', cat:'umum', initials:'PY', col:'red', img:'asets/id/GM Bisnis.jpg' },
  { name:'Verren Evelyna', role:'Koordinator Region', cat:'dpi', initials:'VE', col:'gold', img:'asets/id/Ketua.jpg' },
  { name:'Fiona Isabella Wijaya', role:'Sekretaris Region', cat:'dpi', initials:'FW', col:'red', img:'asets/id/Sekretaris.jpg' },
  { name:'Marsianus William Christantio', role:'Bendahara Regional', cat:'dpi', initials:'MW', col:'gold', img:'asets/id/Bendahara.jpg' },
  { name:'Darius Hosea', role:'Koordinator Divisi Bisnis', cat:'koor', initials:'DH', col:'red', img:'asets/id/Koor Bisnis.jpg' },
  { name:'Evan Adrianno', role:'Koordinator Divisi Humas', cat:'koor', initials:'EA', col:'gold', img:'asets/id/Koor Humas.jpg' },
  { name:'Lu An Hao Yin', role:'Koordinator Divisi Perlengkapan', cat:'koor', initials:'LY', col:'red', img:'asets/id/Koor Perkap.jpg' },
  { name:'Priscilla Sherina Viany', role:'Koordinator Divisi Liturgi', cat:'koor', initials:'PV', col:'gold', img:'asets/id/Koor Liturgi.jpg' },
  { name:'Valentino Pratama', role:'Koordinator Divisi Medkom', cat:'koor', initials:'VP', col:'red', img:'asets/id/Koor Medkom.jpg' },
  { name:'Yohanes Evan Rafelio', role:'Koordinator Divisi Acara', cat:'koor', initials:'YR', col:'gold', img:'asets/id/Koor Acara.jpg' },
  { name:'Darren Christiano Kusjadi', role:'Wakil Koordinator Divisi Humas', cat:'wakil', initials:'DK', col:'red', img:'asets/id/Wakoor Humas.jpg' },
  { name:'Emmanuel Keith Hadipradja', role:'Wakil Koordinator Divisi Acara', cat:'wakil', initials:'EH', col:'gold', img:'asets/id/Wakoor Acara.jpg' },
  { name:'Nathania Graciela Valentina', role:'Wakil Koordinator Divisi Medkom', cat:'wakil', initials:'NV', col:'red', img:'asets/id/Wakoor Medkom.jpg' }
];

function renderPeople(filter) {
  const grid = document.getElementById('peopleGrid');
  const filtered = filter === 'all' ? people : people.filter(p => p.cat === filter);
  grid.innerHTML = filtered.map(p => `
    <div class="person-card fade-in" onclick="openPeopleModal('${p.name}','${p.role}','${p.img}')">
      <div class="person-avatar avatar-${p.col}">${p.initials}</div>
      <div class="person-name">${p.name}</div>
      <div class="person-role">${p.role}</div>
    </div>
  `).join('');
  setTimeout(initFadeIn, 50);
}

function filterPeople(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPeople(cat);
}

function openPeopleModal(name, role, img) {
  document.getElementById('modalPeopleName').textContent = name;
  document.getElementById('modalPeopleRole').textContent = role;
  document.getElementById('modalPeopleImg').src = img;
  document.getElementById('peopleModal').classList.add('open');
}

function closePeopleModal(event) {
  if (event.target.id === 'peopleModal') document.getElementById('peopleModal').classList.remove('open');
}

function closePeopleModalBtn() {
  document.getElementById('peopleModal').classList.remove('open');
}

renderPeople('all');

// ===== EVENTS DATA =====
const eventsData = {
  wajib: [
    {emoji:'🌱',title:'LDK Calon Pengurus',tag:'Wajib',date:'2026',desc:'Latihan Dasar Kepemimpinan untuk calon pengurus baru KMK BINUS. Membangun fondasi kepemimpinan yang kuat berlandaskan iman Katolik.'},
    {emoji:'🎉',title:'EXPO KMK BINUS',tag:'Wajib',date:'2026',desc:'Pameran tahunan KMK untuk memperkenalkan organisasi kepada mahasiswa baru. Greetings Freshmen – Journey as One Family!'},
    {emoji:'🤝',title:'Welcoming Party PMB',tag:'Wajib',date:'2026',desc:'Penerimaan Mahasiswa Baru KMK BINUS. Melangkah maju bersama Kristus, merangkul anggota baru dalam keluarga besar KMK.'},
    {emoji:'🌏',title:'PKM – Pengabdian Masyarakat',tag:'Wajib',date:'2026',desc:'Bersama Kristus hadir membawa pengharapan. Program pengabdian kepada masyarakat sekitar kampus.'},
    {emoji:'🏆',title:'LDK Aktivis',tag:'Wajib',date:'2026',desc:'Latihan Dasar Kepemimpinan untuk aktivis KMK. Institutum a Bono Pastore – dibentuk oleh Gembala yang Baik.'},
    {emoji:'📋',title:'TRPM 2026-2027',tag:'Wajib',date:'2026',desc:'Temu Rencana Pastoral Mahasiswa untuk merencanakan arah pelayanan KMK ke depannya bersama Pastoral Mahasiswa.'},
  ],
  regional: [
    {emoji:'⛪',title:'-',tag:'Regional',date:'2025',desc:'-'},
    {emoji:'🕊️',title:'-',tag:'Regional',date:'2025',desc:'-'},
    {emoji:'🌟',title:'-',tag:'Regional',date:'2025',desc:'-'},
  ],
  rutin: [
    {emoji:'🙏',title:'KMK Jumat',tag:'Rutin',date:'Setiap Hari Jumat',desc:'Acara rutin mingguan KMK BINUS. Doa bersama, sharing iman, pujian, dan persekutuan setiap Jumat.'},
    {emoji:'✝️',title:'Misa Jumat Pertama',tag:'Rutin',date:'Setiap Jumat Diminggu Pertama',desc:'Misa perayaan Jumat Pertama setiap bulan. Momen kudus bersama seluruh anggota KMK.'},
  ]
};

function renderEvents() {
  Object.keys(eventsData).forEach(tab => {
    const panel = document.getElementById(`tab-${tab}`);
    panel.innerHTML = eventsData[tab].map(e => `
      <div class="event-card fade-in" onclick="openEventModal(${JSON.stringify(e).replace(/"/g,'&quot;')})">
        <div class="event-thumb" style="background:${tab==='wajib'?'var(--red-light)':tab==='regional'?'var(--gold-light)':'var(--cream)'}">
          <span>${e.emoji}</span>
        </div>
        <div class="event-body">
          <div class="event-tag tag-${tab==='wajib'?'wajib':'regional'}">${e.tag}</div>
          <div class="event-title">${e.title}</div>
          <div class="event-meta">📅 ${e.date}</div>
        </div>
      </div>
    `).join('');
  });
  setTimeout(initFadeIn, 50);
}
renderEvents();

function switchTab(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.event-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(`tab-${tab}`).classList.add('active');
  setTimeout(initFadeIn, 50);
}

function openEventModal(e) {
  if (typeof e === 'string') e = JSON.parse(e.replace(/&quot;/g,'"'));
  document.getElementById('modalEmoji').textContent = e.emoji;
  document.getElementById('modalTitle').textContent = e.title;
  document.getElementById('modalDesc').textContent = e.desc;
  document.getElementById('modalTag').innerHTML = `<span class="event-tag tag-wajib" style="margin-bottom:0.75rem;">${e.tag} · ${e.date}</span>`;
  const gallery = document.getElementById('modalGallery');
  gallery.innerHTML = Array(6).fill(0).map((_,i) => `<div class="gallery-placeholder">${['📸','🎉','🙏','✝️','😊','🌟'][i]}</div>`).join('');
  document.getElementById('eventModal').classList.add('open');
}

function closeEventModal(ev) {
  if (ev.target === document.getElementById('eventModal')) document.getElementById('eventModal').classList.remove('open');
}

function closeEventModalBtn() {
  document.getElementById('eventModal').classList.remove('open');
}

// ===== GAMES =====
function openGame(g) {
  if (g === 'ttt')   { document.getElementById('gameTTT').classList.add('open'); resetTTT(); }
  if (g === 'dino')  { document.getElementById('gameDino').classList.add('open'); initDino(); }
  if (g === 'snake') { document.getElementById('gameSnake').classList.add('open'); initSnake(); }
}

function closeGame(g) {
  if (g === 'ttt')   { document.getElementById('gameTTT').classList.remove('open'); }
  if (g === 'dino')  { document.getElementById('gameDino').classList.remove('open'); dinoRunning = false; cancelAnimationFrame(dinoRAF); }
  if (g === 'snake') { document.getElementById('gameSnake').classList.remove('open'); clearInterval(snakeInterval); }
}

// =============================================
// === TIC TAC TOE (BUG FIX) ===
// BUG 1: checkTTT() dipanggil di awal tttClick() sebelum board di-update
//        → pindah pengecekan ke SETELAH board diupdate
// BUG 2: tttTurn di-toggle dulu sebelum cek menang
//        → toggle turn hanya jika tidak ada pemenang
// =============================================
let tttBoard = Array(9).fill('');
let tttTurn = 0; // 0=Baba(X), 1=Salib(O)
const tttSymbols = [
  `<img src="asets/babaX.png" class="ttt-img">`,
  `<img src="asets/babaO.png" class="ttt-img">`
];
const tttSymbolsStatus = [
  `<img src="asets/babaX.png" class="ttt-status-img">`,
  `<img src="asets/babaO.png" class="ttt-status-img">`
];
const tttWins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function resetTTT() {
  tttBoard = Array(9).fill('');
  tttTurn = 0;
  document.getElementById('ttt-status').innerHTML = `Giliran:<br> ${tttSymbolsStatus[tttTurn]} <br>${tttTurn===0?'baba X':'baba O'}`;
  document.getElementById('ttt-status').style.color = 'var(--red)';
  const board = document.getElementById('ttt-board');
  board.innerHTML = Array(9).fill(0).map((_,i) => `<div class="ttt-cell" id="c${i}" onclick="tttClick(${i})"></div>`).join('');
}

function tttClick(i) {
  // Abaikan klik jika sel sudah terisi
  if (tttBoard[i] !== '') return;
  // Abaikan klik jika sudah ada pemenang
  if (checkTTT()) return;

  // FIX: set board DULU, baru cek menang
  tttBoard[i] = tttTurn;
  document.getElementById(`c${i}`).innerHTML = tttSymbols[tttTurn];

  const w = checkTTT();
  if (w) {
    // FIX: tampilkan simbol pemenang dari tttTurn SEKARANG (sebelum toggle)
    document.getElementById('ttt-status').innerHTML = `🎉 Menang!!!<br>${tttSymbolsStatus[tttTurn]}`;
    w.forEach(idx => document.getElementById(`c${idx}`).classList.add('win'));
  } else if (tttBoard.every(v => v !== '')) {
    document.getElementById('ttt-status').textContent = '🤝 Seri!';
  } else {
    // FIX: toggle turn hanya jika belum ada pemenang
    tttTurn = 1 - tttTurn;
    document.getElementById('ttt-status').innerHTML = `Giliran:<br> ${tttSymbolsStatus[tttTurn]} <br>${tttTurn===0?'baba X':'baba O'}`;
  }
}

function checkTTT() {
  for (const [a,b,c] of tttWins) {
    if (tttBoard[a] !== '' && tttBoard[a] === tttBoard[b] && tttBoard[b] === tttBoard[c]) return [a,b,c];
  }
  return null;
}

// =============================================
// === DINO JUMP (BUG FIX) ===
// BUG 1: Baba image (babaImg) tidak ditampilkan saat game berjalan
//        → gambar hanya di-draw saat !dinoStarted, padahal harus selalu
// BUG 2: Collision detection tidak akurat
//        → posisi dino dan obstacle tidak sesuai dengan yang digambar
//        → dino X=30..80, Y dari (dino.y-40) hingga dino.y
//        → obstacle X=o.x..o.x+24, ground=145, tinggi ke atas=o.h
// =============================================
let dinoRunning = false, dinoRAF, dinoScore = 0;
let dino = {y:105, vy:0, jumping:false};
let obstacles = [], dinoSpeed = 3, dinoFrame = 0, dinoStarted = false;

const GROUND_Y = 145; // posisi tanah di canvas
const DINO_W = 50, DINO_H = 50;
const DINO_X = 30;   // posisi X dino tetap

function initDino() {
  const canvas = document.getElementById('dino-canvas');
  const ctx = canvas.getContext('2d');

  // FIX: buat image sekali, simpan di luar loop agar selalu bisa dipakai
  const babaImg = new Image();
  babaImg.src = 'asets/babadino.svg';

  dino = {y: GROUND_Y - DINO_H, vy:0, jumping:false};
  obstacles = []; dinoScore = 0; dinoSpeed = 3; dinoFrame = 0; dinoStarted = false;
  dinoRunning = true;
  document.getElementById('dino-score').textContent = 'Skor: 0';

  function jump() {
    if (!dinoStarted) { dinoStarted = true; return; }
    if (!dino.jumping) { dino.vy = -12; dino.jumping = true; }
  }

  canvas.onclick = jump;

  // FIX: gunakan named handler agar bisa dibersihkan saat game tutup
  function keyHandler(e) {
    if (e.code === 'Space' && document.getElementById('gameDino').classList.contains('open')) {
      e.preventDefault();
      jump();
    }
  }
  // Hapus handler lama, pasang yang baru
  canvas._keyHandler && document.removeEventListener('keydown', canvas._keyHandler);
  canvas._keyHandler = keyHandler;
  document.addEventListener('keydown', keyHandler);

  function loop() {
    if (!dinoRunning) return;
    ctx.clearRect(0, 0, 420, 160);

    // Sky
    ctx.fillStyle = '#fdf6e3';
    ctx.fillRect(0, 0, 420, 160);

    // Ground
    ctx.fillStyle = '#d9c7a0';
    ctx.fillRect(0, GROUND_Y, 420, 15);

    if (!dinoStarted) {
      // Tampilkan baba diam dan teks "Klik untuk mulai"
      ctx.drawImage(babaImg, DINO_X, dino.y, DINO_W, DINO_H);
      ctx.font = '14px DM Sans,sans-serif';
      ctx.fillStyle = '#999';
      ctx.fillText('Klik untuk mulai!', 100, 90);
    } else {
      // FIX: gambar babaImg SELALU saat game berjalan (bukan emoji)
      ctx.drawImage(babaImg, DINO_X, dino.y, DINO_W, DINO_H);

      // Physics
      dino.vy += 0.7;
      dino.y += dino.vy;
      const groundPos = GROUND_Y - DINO_H;
      if (dino.y >= groundPos) { dino.y = groundPos; dino.vy = 0; dino.jumping = false; }

      // Spawn obstacles
      dinoFrame++;
      if (dinoFrame % Math.max(60 - Math.floor(dinoScore / 5), 25) === 0) {
        obstacles.push({x: 420, w: 24, h: 20 + Math.random() * 24});
      }
      obstacles.forEach(o => { o.x -= dinoSpeed; });
      obstacles = obstacles.filter(o => o.x > -40);
      dinoSpeed = 3 + dinoScore * 0.03;

      // Draw obstacles
      obstacles.forEach(o => {
        ctx.font = Math.floor(o.h + 16) + 'px serif';
        ctx.fillText('🌵', o.x, GROUND_Y);
      });

      // FIX: Collision detection berdasarkan koordinat gambar yang sebenarnya
      // Dino bounding box: x=[DINO_X+6, DINO_X+DINO_W-6], y=[dino.y+6, dino.y+DINO_H-6]
      const dinoLeft   = DINO_X + 6;
      const dinoRight  = DINO_X + DINO_W - 6;
      const dinoTop    = dino.y + 6;
      const dinoBottom = dino.y + DINO_H - 6;

      for (const o of obstacles) {
        // Obstacle bounding box: x=[o.x, o.x+o.w], y=[GROUND_Y-o.h, GROUND_Y]
        const obsLeft   = o.x + 2;
        const obsRight  = o.x + o.w - 2;
        const obsTop    = GROUND_Y - o.h;
        const obsBottom = GROUND_Y;

        if (dinoRight > obsLeft && dinoLeft < obsRight &&
            dinoBottom > obsTop && dinoTop < obsBottom) {
          dinoRunning = false;
          ctx.font = '18px DM Sans,sans-serif';
          ctx.fillStyle = '#C1272D';
          ctx.fillText(`💥 Game Over! Skor: ${dinoScore}`, 80, 80);
          return;
        }
      }

      if (dinoFrame % 6 === 0) {
        dinoScore++;
        document.getElementById('dino-score').textContent = `Skor: ${dinoScore}`;
      }
    }
    dinoRAF = requestAnimationFrame(loop);
  }

  cancelAnimationFrame(dinoRAF);
  loop();
}

// =============================================
// === SNAKE GAME (BUG FIX) ===
// BUG 1: document.onkeydown di-override antara dino & snake
//        → ganti ke addEventListener per-game dengan flag pengecekan
// BUG 2: snakeDir() buttons arah terbalik
//        → snakeDir(0,-1) = atas, snakeDir(0,1) = bawah
//        → di HTML: ⬆ memanggil snakeDir(0,-1) ✓, ⬇ memanggil snakeDir(0,1) ✓
//        → TAPI ⬅ memanggil snakeDir(-1,0) dan ➡ memanggil snakeDir(1,0)
//        → Grid: x bertambah ke kanan, y bertambah ke bawah
//        → HTML asal: ⬆=snakeDir(0,-1), ⬅=snakeDir(-1,0), ⬇=snakeDir(0,1), ➡=snakeDir(1,0)
//        → Ini BENAR. Bug sebenarnya: di HTML ⬆ & ⬇ terbalik posisinya
//        → Fix: pastikan mapping konsisten di HTML dan fungsi
// =============================================
let snakeInterval,
    snakeBody = [],
    snakeDir_v = {x:1, y:0},
    snakeFood = {x:5, y:5},
    snakeScoreVal = 0;

const COLS = 15, ROWS = 15, SZ = 20;

const babaSnake = new Image();
babaSnake.src = 'asets/babamamam.svg';

function initSnake() {
  clearInterval(snakeInterval);

  snakeBody = [{x:7,y:7},{x:6,y:7},{x:5,y:7}];
  snakeDir_v = {x:1, y:0};
  snakeScoreVal = 0;
  placeFood();
  document.getElementById('snake-score').textContent = '⭐ 0';
  snakeInterval = setInterval(snakeTick, 300);

  // FIX: Gunakan addEventListener bukan document.onkeydown
  // Hapus listener lama jika ada
  if (initSnake._keyHandler) document.removeEventListener('keydown', initSnake._keyHandler);

  initSnake._keyHandler = function(e) {
    if (!document.getElementById('gameSnake').classList.contains('open')) return;
    const map = {
      'ArrowUp':    [0,-1],
      'ArrowDown':  [0, 1],
      'ArrowLeft':  [-1, 0],
      'ArrowRight': [1, 0]
    };
    if (map[e.key]) {
      e.preventDefault();
      const [nx, ny] = map[e.key];
      if (!(nx === -snakeDir_v.x && ny === -snakeDir_v.y)) {
        snakeDir_v = {x:nx, y:ny};
      }
    }
  };
  document.addEventListener('keydown', initSnake._keyHandler);

  drawSnake();
}

// FIX: snakeDir untuk tombol on-screen
// ⬆ = y berkurang (-1), ⬇ = y bertambah (+1), ⬅ = x berkurang (-1), ➡ = x bertambah (+1)
function snakeDir(x, y) {
  if (!(x === -snakeDir_v.x && y === -snakeDir_v.y)) {
    snakeDir_v = {x, y};
  }
}

function placeFood() {
  snakeFood = {
    x: Math.floor(Math.random() * COLS),
    y: Math.floor(Math.random() * ROWS)
  };
}

function snakeTick() {
  const head = {
    x: snakeBody[0].x + snakeDir_v.x,
    y: snakeBody[0].y + snakeDir_v.y
  };

  // Game over: keluar batas atau tabrak diri
  if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS ||
      snakeBody.some(s => s.x === head.x && s.y === head.y)) {
    clearInterval(snakeInterval);
    drawSnake();
    const canvas = document.getElementById('snake-canvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#C1272D';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`Game Over! ⭐ ${snakeScoreVal}`, 65, 150);
    return;
  }

  snakeBody.unshift(head);

  if (head.x === snakeFood.x && head.y === snakeFood.y) {
    snakeScoreVal++;
    document.getElementById('snake-score').textContent = `⭐ ${snakeScoreVal}`;
    placeFood();
  } else {
    snakeBody.pop();
  }

  drawSnake();
}

function drawSnake() {
  const canvas = document.getElementById('snake-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 300, 300);

  // Grid
  ctx.strokeStyle = 'rgba(0,0,0,0.05)';
  ctx.lineWidth = 0.5;
  for (let i = 0; i <= COLS; i++) { ctx.beginPath(); ctx.moveTo(i*SZ,0); ctx.lineTo(i*SZ,300); ctx.stroke(); }
  for (let i = 0; i <= ROWS; i++) { ctx.beginPath(); ctx.moveTo(0,i*SZ); ctx.lineTo(300,i*SZ); ctx.stroke(); }

  // Food
  ctx.font = '18px serif';
  ctx.fillText('⭐', snakeFood.x * SZ + 1, snakeFood.y * SZ + SZ - 2);

  // Snake
  snakeBody.forEach((s, i) => {
    if (i === 0) {
      // Head = Baba image
      ctx.drawImage(babaSnake, s.x * SZ, s.y * SZ, SZ, SZ);
    } else {
      ctx.fillStyle = '#C1272D';
      ctx.beginPath();
      ctx.roundRect(s.x * SZ + 2, s.y * SZ + 2, SZ - 4, SZ - 4, 5);
      ctx.fill();
    }
  });
}

// INIT
navigate('home');
