// ====== EDIT HERE ======
const CODE = "2911"; // the password
// photo: put an image as a data: URI (or leave "" for a colour placeholder)
const CARDS = [
  { name: "Pinni", photo: "images/pinni.png", text : "-" },
  { name: "Irvan", photo: "images/irvan.png", text : "-" },
  { name: "Nana", photo: "images/nana.jpg", text : "-" },
  { name: "Yuno", photo: "images/yuno.png", text : "-" },
  { name: "Chiiyo", photo: "images/chiiyo.png", text : "HBD Tapirr :D" }
];
// =======================
const FROG = { green: 'images/frog-green.webp', pink: 'images/frog-pink.webp' };
const $ = id => document.getElementById(id);
let current = null;

// falling white leaves: some behind the character, some in front
const LEAF_TYPES = {
  far:   {size:[26,14], op:.55, blur:'1.2px', dur:[14,7]},   // small, faint, behind
  mid:   {size:[46,32], op:.95, blur:'0px',   dur:[9,7]},    // normal, behind
  front: {size:[60,36], op:1,   blur:'0px',   dur:[8,5]}     // big, in front of the character
};
function makeLeaf(layer, type) {
  const t = LEAF_TYPES[type];
  const el = document.createElement('div');
  el.className = 'leaf';
  el.style.setProperty('--r', Math.random() * 360 + 'deg');
  el.style.setProperty('--x', Math.random() * 100 + '%');
  el.style.setProperty('--s', t.size[0] + Math.random() * t.size[1] + 'px');
  el.style.setProperty('--o', t.op);
  el.style.setProperty('--b', t.blur);
  el.style.setProperty('--d', t.dur[0] + Math.random() * t.dur[1] + 's');
  el.style.setProperty('--dl', -Math.random() * 16 + 's');
  el.style.setProperty('--dx', (Math.random() < .5 ? -1 : 1) * (25 + Math.random() * 60) + 'px');
  el.style.setProperty('--f', 1.6 + Math.random() * 1.8 + 's');
  el.innerHTML = '<img src="images/leaf.webp" alt="">';
  layer.appendChild(el);
}
for (let i = 0; i < 12; i++) makeLeaf($('stage'), Math.random() < .5 ? 'far' : 'mid');  // behind
for (let i = 0; i < 7; i++)  makeLeaf($('stageFront'), 'front');                          // in front

// floating light dust (cinematic bokeh)
for (let i = 0; i < 26; i++) {
  const m = document.createElement('div');
  m.className = 'mote';
  m.style.setProperty('--x', Math.random() * 100 + '%');
  m.style.setProperty('--s', 4 + Math.random() * 12 + 'px');
  m.style.setProperty('--d', 16 + Math.random() * 18 + 's');
  m.style.setProperty('--dl', -Math.random() * 30 + 's');
  m.style.setProperty('--t', 1.5 + Math.random() * 3 + 's');
  m.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
  $('stage').appendChild(m);
}


function photo(c, cls) {
  const bg = c.photo ? `background-image:url('${c.photo}')` : `background:${c.color}`;
  return `<div class="${cls || 'ph'}" style="${bg}">${c.photo ? '' : c.name.slice(-1)}</div>`;
}
function cardHTML(i) {
  return `<div class="card" data-i="${i}"><img class="lt" src="images/letter.png" alt="">${photo(CARDS[i])}<img class="frog" src="${i % 2 ? FROG.green : FROG.pink}" data-i="${i}" alt=""></div>`;
}

// page 2 cards
$('row').innerHTML = CARDS.map((_, i) => cardHTML(i)).join('');

// page 3
function openCard(i) {
  current = i;
  const c = CARDS[i];
  $('letter').innerHTML = `${photo(c)}<h2>${c.name}</h2><p>${c.text}</p>`;
  $('letter').classList.remove('pop'); void $('letter').offsetWidth; $('letter').classList.add('pop');
  $('others').innerHTML = CARDS.map((_, j) => j === i ? '' : cardHTML(j)).join('');
  $('bigfrog').src = i % 2 ? FROG.green : FROG.pink;
  $('detail').classList.remove('hide');
}
function closeCard() { current = null; $('detail').classList.add('hide'); }

$('row').addEventListener('click', e => {
  const t = e.target.closest('[data-i]');
  if (t) openCard(+t.dataset.i);
});
$('others').addEventListener('click', e => {
  const t = e.target.closest('[data-i]');
  if (t) { e.stopPropagation(); openCard(+t.dataset.i); }
});
// click outside the letter / small cards => back to page 2
$('detail').addEventListener('click', e => {
  if (!e.target.closest('.letter') && !e.target.closest('.others')) closeCard();
});

// page 1 -> loading -> page 2
function unlock() {
  if ($('code').value === CODE) {
    $('loading').classList.remove('hide');
        startMusic();
      setTimeout(() => {
      $('lock').classList.add('hide');
      $('loading').classList.add('hide');
      $('main').classList.add('reveal');                               // new
      setTimeout(() => $('main').classList.remove('reveal'), 2600);    // new
    }, 2400);
  } else {
    $('err').textContent = 'Wrong code, try again 🐸';
    $('code').classList.remove('shake'); void $('code').offsetWidth; $('code').classList.add('shake');
    $('code').value = '';
  }
}
$('go').onclick = unlock;
$('code').addEventListener('keydown', e => { if (e.key === 'Enter') unlock(); });


// ===== background music (loops) =====
const SONG_URL = "audio/Caffe Latte 天月-あまつき.mp3";   // <- put the song link or file here, e.g. "audio/song.mp3"
const SONG_VOLUME = 0.6;
const bgm = new Audio();
bgm.loop = true;
bgm.volume = 0;
let muted = false;


function startMusic() {
  if (!SONG_URL) return;
  if (!bgm.src) bgm.src = SONG_URL;
  bgm.play().then(() => {
    $('mute').classList.remove('hide');
    let v = 0;                                   // slow fade-in
    const fade = setInterval(() => {
      v = Math.min(SONG_VOLUME, v + 0.03);
      bgm.volume = muted ? 0 : v;
      if (v >= SONG_VOLUME) clearInterval(fade);
    }, 120);
  }).catch(() => {});
}

$('mute').addEventListener('click', () => {
  muted = !muted;
  bgm.volume = muted ? 0 : SONG_VOLUME;
  $('mute').textContent = muted ? '🔇' : '🔊';
});

// pause when the tab is hidden, resume when it comes back
document.addEventListener('visibilitychange', () => {
  if (!SONG_URL || !bgm.src) return;
  document.hidden ? bgm.pause() : bgm.play().catch(() => {});
});