// ====== GANTI BAGIAN INI SESUAI KEINGINANMU ======
const CONFIG = {
  nama: "Ceyy",
  pengirim: "Luthfi",
  surat: `Hai kamu.
Ada beberapa hal yang pengen aku sampaikan.
Kalau kamu gamau baca, boleh langsung keluar aja kok.`,
  // Tiap bab: judul, lalu kalimat yang muncul satu per satu
  cerita: [
    { judul: "Kurangin insecurenya yaa", kalimat: [
      "Aku cuma mau kamu tahu kalau kamu itu sudah lebih dari cukup.",
      "Jangan terlalu sering meragukan diri sendiri atau merasa kurang, karena di mataku kamu punya banyak hal indah.",
      "Kamu itu sudah sempurna dengan segala kelebihan dan kekuranganmu.",
      "So, please don't be too hard on yourself, you're beautiful just the way you are"
    ]},
    { judul: "Thanks ceyy", kalimat: [
      "Makasih ya udah hadir dan jadi bagian dari hari-hariku.",
      "Aku senang bisa kenal sama kamu.",
      "Terima kasih sudah meluangkan waktu dan memberikan banyak hal baik.",
      "I really appreciate you, more than you know. ❤️"
    ]},
    { judul: "Jujur perasaanku", kalimat: [
      "Awalnya aku cuma menyimak ceritamu, tanpa berpikir akan sejauh ini.",
      "But somehow, I started looking forward to every little story you told me.",
      "Sampai akhirnya, aku sadar kalau aku bukan cuma suka mendengarkan ceritamu, but I’m also starting to like you.",
      "Aku suka kamu.",
      "Bukan buat maksa kamu jawab sekarang. Aku cuma pengen kamu tahu."
    ]}
  ],
  pertanyaan: "Mau kasih aku kesempatan buat lebih dekat sama kamu?",
  balasanYa: "Makasih ya sudah menerima perasaanku, I'm really happy that we feel the same way, semoga kita bisa saling memahami dan menciptakan banyak cerita indah bersama. ❤️",
  balasanTidak: "Makasih ya sudah jujur tentang perasaanmu, it's okay, I respect your decision, semoga kamu selalu bahagia meskipun bukan aku yang menjadi pilihanmu.",
  nomorWA: "6287892814383", // opsional, format 628xxxx
  youtubeId: "nyuo9-OjNNg",
  fileLagu: "lagu/lagu.mp3"
};
// ==================================================

const $ = (s) => document.querySelector(s);
["nama", "surat", "pertanyaan"].forEach((k) => ($("#" + k).textContent = CONFIG[k]));

function bunga(warna) {
  let kelopak = "";
  for (let i = 0; i < 8; i++)
    kelopak += `<ellipse cx="50" cy="24" rx="17" ry="25" transform="rotate(${i * 45} 50 50)"/>`;
  return `<svg viewBox="0 0 100 100" width="100%" fill="${warna}" stroke="#fff6" stroke-width="2">${kelopak}<circle cx="50" cy="50" r="13" fill="#f6d27a"/></svg>`;
}

$("#amplop").onclick = () => {
  if (!sedangMain) $("#putar").click();
  const warna = ["#e88aa0", "#f4b6c2", "#fff0e6", "#c9506e"];
  for (let i = 0; i < 90; i++) {
    const el = document.createElement("div");
    el.className = "kuntum";
    el.innerHTML = bunga(warna[i % warna.length]);
    el.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${120 + Math.random() * 160}px;animation-delay:${Math.random() * 0.6}s`;
    $("#bunga").append(el);
  }
  setTimeout(() => { $("#pembuka").hidden = true; $("#halaman").hidden = false; }, 1300);
  setTimeout(() => ($("#bunga").innerHTML = ""), 4000);
};

let sedangMain = false, audio, frame;

$("#putar").onclick = () => {
  sedangMain = !sedangMain;
  if (CONFIG.fileLagu) {
    audio ??= new Audio(CONFIG.fileLagu);
    sedangMain ? audio.play().catch(() => atur(false)) : audio.pause();
    audio.onended = () => atur(false);
  } else if (!frame) {
    frame = document.createElement("iframe");
    frame.src = `https://www.youtube.com/embed/${CONFIG.youtubeId}?autoplay=1&enablejsapi=1`;
    frame.allow = "autoplay; encrypted-media";
    frame.title = "Pemutar lagu";
    $("#pemutar").append(frame);
    $("#pemutar").hidden = false;
  } else {
    frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: sedangMain ? "playVideo" : "pauseVideo", args: [] }), "*");
  }
  atur(sedangMain);
};

function atur(main) {
  sedangMain = main;
  document.body.classList.toggle("main", main);
  $("#putar").textContent = main ? "❚❚" : "▶";
}

CONFIG.cerita.forEach((bab) => {
  const el = document.createElement("section");
  el.className = "bab";
  el.hidden = true;
  const judul = document.createElement("h1");
  judul.textContent = bab.judul;
  el.append(judul);
  bab.kalimat.forEach((teks) => {
    const p = document.createElement("p");
    p.className = "kalimat";
    p.textContent = teks;
    p.hidden = true;
    el.append(p);
  });
  $("#cerita").append(el);
});

const semuaBab = document.querySelectorAll(".bab");
let nomor = 0;

// Satu ketukan = satu kalimat; kalau sudah habis, pindah bab
$("#lanjut").onclick = () => {
  let kalimat = semuaBab[nomor].querySelector(".kalimat[hidden]");
  if (!kalimat) {
    semuaBab[nomor].hidden = true;
    semuaBab[++nomor].hidden = false;
    window.scrollTo(0, 0);
    kalimat = semuaBab[nomor].querySelector(".kalimat");
  }
  if (kalimat) {
    kalimat.hidden = false;
    kalimat.scrollIntoView({ block: "nearest" });
  }
  $("#lanjut").hidden = nomor === semuaBab.length - 1;
};

document.querySelectorAll("[data-jawab]").forEach((tombol) => {
  tombol.onclick = () => {
    const ya = tombol.dataset.jawab === "ya";
    $("#balasan").textContent = (ya ? CONFIG.balasanYa : CONFIG.balasanTidak) + " — " + CONFIG.pengirim;
    const pesan = `${CONFIG.pengirim}, jawabanku: ${tombol.textContent}`;
    $("#kirim").href = `https://wa.me/${CONFIG.nomorWA}?text=${encodeURIComponent(pesan)}`;
    $("#kirim").hidden = false;
  };
});
