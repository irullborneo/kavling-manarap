// ISI PROPOSAL UNTUK PENGEMBANG
// Teks dialog dan form ada di file ini. Denah 3D ada di denah3d.js.
// Angka mengikuti denah pengajuan (rencana, bukan surat ukur).
{
const JALAN_DALAM = 2079.1, PELEBARAN = 672.1, MASJID = 770, KOSONG = 420, DIARSIR = 2762.9;
const PETA = "https://www.google.com/maps/dir/?api=1&destination=-3.361942%2C114.6595338";
const isian = { perusahaan: "", kota: "", nama: "", minat: "" }; // hanya di memori halaman, tidak disimpan
let opsiTerakhir = "";

// C1, C2, C3 menjadi C1–C3
function daftar(kavling) {
  const hasil = [];
  for (const b of "ABCD") {
    const n = kavling.filter((k) => k.id[0] === b).map((k) => k.index).sort((a, z) => a - z);
    for (let i = 0; i < n.length; i++) {
      const awal = n[i]; while (n[i + 1] === n[i] + 1) i++;
      hasil.push(awal === n[i] ? b + awal : `${b}${awal}${n[i] - awal > 1 ? "–" : ", "}${b}${n[i]}`);
    }
  }
  return hasil.join(", ");
}

const isi = {
  // Info tanah
  land: (c) => {
    const guna = [["Kavling yang ditawarkan", c.tanah.offered, "#2f8a5b"], ["Diarsir, tidak dijual", DIARSIR, "#b0654c"], ["Jalan dalam 8 m", JALAN_DALAM, "#5d6a66"], ["Lahan masjid", MASJID, "#8a9a72"], ["Pelebaran jalan barat", PELEBARAN, "#5d6a66"], ["Tanah kosong", KOSONG, "#8a9a72"]];
    return `<div class="dialog-tag">${c.ikon("ShieldCheck", 18)} Manarap Baru</div>
    <h2>Informasi tanah</h2>
    <div class="land-stats">
      <div><span>Luas tanah induk</span><strong>${c.luas(c.tanah.area)}</strong></div>
      <div><span>Hak atas tanah induk</span><strong>${c.tanah.title}</strong></div>
      <div><span>Kavling ditawarkan</span><strong>${c.ditawarkan.length} kavling</strong></div>
    </div>
    <h3>Penggunaan lahan</h3>
    <ul class="guna">${guna.map(([n, v, w]) => `<li style="--w:${(v / c.tanah.area) * 100}%;--k:${w}"><span>${n}</span><b>${c.luas(v)}</b><i></i></li>`).join("")}</ul>
    <h3>Kavling per blok</h3>
    <div class="block-areas">${c.blok.map((b) => `<div><span><i style="background:${b.color}"></i>Blok ${b.key}, ${b.plots.length} kavling, ${b.plots[0].jenis.toLowerCase()}</span><strong>${c.luas(c.jumlahLuas(b.plots))}</strong></div>`).join("")}</div>
    <h3>Status dan akses</h3>
    <ul class="poin">
      <li>Sertifikat Hak Milik (SHM), belum dipecah per kavling. PBB tahun 2026 sudah lunas.</li>
      <li>Berbatasan langsung dengan Jalan Handil Jambu sepanjang 61,72 m.</li>
      <li>Blok A, B, dan D2 menghadap jalan dalam selebar 8 m.</li>
      <li>Blok C dan D1 menghadap jalan barat. Jalan yang ada ± 4 m dan berada di luar lahan. Rencananya menjadi ± 6,7 m di depan kavling tahap 1, dan ± 5 m pada 34 m pertama dari jalan raya.</li>
      <li>Status dan izin pemakaian jalan barat diperiksa bersama sebelum perjanjian.</li>
      <li>Ukuran akhir mengikuti pengukuran Kantor Pertanahan dan site plan yang disahkan.</li>
    </ul>
    <div class="aksi"><button class="cta" data-action="contact">${c.wa} Minta penawaran</button><button class="secondary" data-action="location">${c.ikon("Map", 18)} Peta dan rute</button></div>`;
  },

  // Proposal
  partner: (c) => `<div class="dialog-tag">${c.ikon("Handshake", 18)} Proposal untuk pengembang</div>
    <h2>Kami menyediakan lahan, Anda membangun dan memasarkan</h2>
    <p class="sorot">Ada harga khusus untuk pengembang. Tekan Minta penawaran untuk menanyakannya.</p>
    <p><b>Pengembangan tahap 1 adalah 10 rumah di C1–C10.</b> Kavling lain dapat dibahas dalam perjanjian baru jika tahap 1 berhasil. Harga tanah tetap per kavling dan dirundingkan bersama.</p>
    <h3>Dua pilihan untuk Blok C</h3>
    <div class="banding">${[
      ["komersial", "10 × 15 m (150 m²)", "21 kavling, C1–C21", "10 kavling, 1.500 m²", "± 262 m²", "Diusulkan pengembang", "KPR komersial atau tunai"],
      ["subsidi", "8 × 15 m (120 m²)", "26 kavling, C1–C26", "10 kavling, 1.200 m²", "± 207 m²", "Luas lantai 21–36 m², sesuai ketentuan pemerintah", "KPR subsidi bagi pembeli yang memenuhi syarat"],
    ].map(([o, ...v]) => `<section class="${o === c.opsi ? "aktif" : ""}"><h4>${c.pilihan[o].nama}</h4><dl>${["Ukuran kavling", "Seluruh Blok C", "Tahap 1, C1–C10", "Tanah pelebaran jalan, tahap 1", "Tipe rumah", "Pembiayaan pembeli"].map((l, i) => `<div><dt>${l}</dt><dd>${v[i]}</dd></div>`).join("")}</dl><button class="secondary" data-opsi="${o}"${o === c.opsi ? " data-action=\"close\"" : ""}>Lihat di denah 3D</button></section>`).join("")}</div>
    <p>Kavling paling utara, C21 atau C26, luasnya 156,7 m² pada kedua pilihan. Blok A, B, dan D untuk rumah komersial saja. Setelah menerima penawaran, pemilik lahan menetapkan satu pilihan untuk seluruh Blok C.</p>
    <h3>Pembagian peran</h3>
    <table class="peran"><thead><tr><th>Bidang</th><th>Pemilik lahan</th><th>Pengembang</th></tr></thead><tbody>${[
      ["Lahan", "Menyediakan C1–C10 dan tanah pelebaran jalan di depannya", "Memeriksa kondisi dan legalitas lahan"],
      ["Izin", "Memberi persetujuan dan dokumen", "Mengurus KKPR, site plan, dan PBG"],
      ["Sertifikat", "Menandatangani dokumen pertanahan", "Mengurus dan membiayai pemecahan bersama PPAT"],
      ["Dana", "Tidak menyetor modal tunai", "Menyediakan modal dan mengajukan kredit"],
      ["Pembangunan", "Memantau kemajuan", "Membangun rumah, jalan, drainase, listrik, dan air"],
      ["Penjualan", "Menandatangani AJB setelah syarat pembayaran terpenuhi", "Memasarkan rumah dan mengurus KPR pembeli"],
      ["Khusus subsidi", "Memberi dokumen lahan yang diperlukan", "Mendaftarkan proyek, memenuhi syarat rumah subsidi, dan memastikan ketersediaan kuota di bank"],
    ].map((r) => `<tr><td>${r[0]}</td><td data-l="Pemilik">${r[1]}</td><td data-l="Pengembang">${r[2]}</td></tr>`).join("")}</tbody></table>
    <h3>Tahapan</h3>
    <ol class="tahap">${["Pertemuan awal dan kunjungan lokasi", "Pemeriksaan legalitas lahan, status jalan, tata ruang, dan profil pengembang", "Penawaran tertulis untuk komersial, subsidi, atau keduanya", "Penetapan pilihan, harga tanah, dan jadwal", "Penandatanganan perjanjian di hadapan notaris", "Izin, pemecahan sertifikat, dan pembiayaan", "Pembangunan, penjualan, dan serah terima rumah"].map((t) => `<li>${t}</li>`).join("")}</ol>
    <h3>Yang perlu disiapkan</h3>
    <ul class="poin">
      <li>Profil perusahaan, akta pendirian, NIB, dan NPWP</li>
      <li>Daftar proyek yang selesai dan sedang berjalan</li>
      <li>Bukti kerja sama dengan bank, jika ada, dan laporan keuangan dua tahun terakhir</li>
      <li>Penawaran tertulis: harga tanah per kavling dan tahap pembayarannya, tipe dan rencana harga rumah, bank, serta lama pengerjaan</li>
    </ul>
    <p>Salinan dokumen lahan dapat diperiksa setelah pertemuan awal dan kesepakatan kerahasiaan. Proposal ini undangan untuk berunding dan belum mengikat kedua pihak.</p>
    <div class="aksi"><button class="cta" data-action="contact">${c.wa} Minta penawaran</button><button class="secondary" data-action="land">${c.ikon("ShieldCheck", 18)} Info tanah</button></div>`,

  // Lokasi
  location: (c) => `<h2>Lokasi lahan</h2>
    <p class="district">${c.tanah.address}.</p>
    <div class="satellite">${navigator.onLine && !/claude/.test(location.hostname)
      ? '<iframe title="Peta satelit sekitar Masjid Silahudin" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1867.009998208466!2d114.6589016!3d-3.3612526!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2de427dff2c2d7d3%3A0xd645d85bbea32cc6!2sMasjid%20Silahudin!5e1!3m2!1sid!2sid!4v1798723637854!5m2!1sid!2sid" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
      : "<p>Peta satelit belum bisa dimuat di sini. Gunakan tombol Google Maps di bawah.</p>"}</div>
    <h3>${c.ikon("MapPin", 18)} Masjid Silahudin</h3>
    <p>Pin dan rute menuju masjid. Dari jalan raya, akses kavling berada di sebelah kiri masjid dan memanjang ke belakangnya.</p>
    <p class="street">Google Maps menamai jalan depan masjid Jl. Handil Dua. Pada denah tanah, namanya Jl. Handil Jambu.</p>
    <div class="map-actions">
      <a class="cta" href="${PETA}" target="_blank" rel="noopener">${c.ikon("Map")} Rute ke masjid</a>
      <a class="secondary" href="https://maps.app.goo.gl/5onFFsxQ37Z2gMj9A" target="_blank" rel="noopener">Buka Google Maps ${c.ikon("ArrowUpRight", 16)}</a>
    </div>
    <button class="secondary" data-action="contact">${c.wa} Minta penawaran</button>`,

  // Form penawaran. Isinya hanya masuk ke teks WhatsApp.
  contact: (c) => {
    const k = c.terpilih;
    return `<h2>Minta harga khusus pengembang</h2>
    <p class="atas">Setelah diisi, WhatsApp terbuka dengan pesan ini. Anda tinggal menekan kirim di sana.</p>
    <form class="minta" novalidate>
      <label for="perusahaan">Nama perusahaan</label>
      <input id="perusahaan" autocomplete="organization" maxlength="80" required>
      <label for="kota">Kota/Kabupaten</label>
      <input id="kota" autocomplete="address-level2" maxlength="60" required>
      <label for="nama">Nama Anda</label>
      <input id="nama" autocomplete="name" maxlength="60" required>
      <fieldset${k.length && !k.some((x) => x.id[0] === "C") ? " hidden" : ""}><legend>Pilihan Blok C</legend>
        ${[["komersial", "Komersial"], ["subsidi", "Subsidi"], ["keduanya", "Keduanya"]].map(([v, t]) => `<label><input type="radio" name="minat" id="minat-${v}" value="${v}"><span>${t}</span></label>`).join("")}
      </fieldset>
      <p class="pesan" aria-live="off"></p>
      <p class="salah" role="alert"></p>
      <a class="cta kirim" target="_blank" rel="noopener" href="https://wa.me/${c.tujuan}">${c.wa} Lanjut ke WhatsApp</a>
      <button type="submit" hidden></button>
    </form>
    <p class="kaki">${k.length ? "" : "Untuk menyebut kavling tertentu, tekan ikon hati di Daftar Kavling. "}Halaman ini tidak menyimpan isian Anda. Nomor kami <b style="white-space:nowrap">${c.nomor.match(/.{1,4}/g).join("-")}</b>.</p>`;
  },

  // Panduan
  help: () => `<h2>Panduan denah</h2>
    <p>Pilih Blok C, lalu tekan tab Komersial atau Subsidi untuk melihat susunan kavlingnya. Blok A, B, dan D untuk rumah komersial. Garis ungu tua menandai pengembangan tahap 1, C1–C10. Bidang berarsir, masjid, dan tanah kosong tidak dijual.</p>
    <p>Tarik dengan satu jari atau tombol kiri mouse untuk memutar denah. Tarik ke atas atau bawah untuk mengubah kemiringan. Geser peta dengan dua jari atau tahan tombol kanan mouse sambil menarik. Gulir atau cubit untuk zoom. Tekan panah melingkar untuk kembali ke tampilan awal.</p>
    <p>Tekan ikon hati untuk memilih kavling. Pilihan Anda ikut masuk ke form penawaran.</p>
    <p>Lalu lintas, bangunan, dan lahan di sekitar denah merupakan ilustrasi. Untuk citra satelit, buka menu Lokasi.</p>
    <button class="cta" data-action="close">Mengerti</button>`,
};

function pasangForm(dialog, c) {
  const $ = (s) => dialog.querySelector(s), kolom = ["perusahaan", "kota", "nama"].map((i) => $("#" + i));
  const bersih = (e) => e.value.replace(/\s+/g, " ").trim();
  // Blok C baru terisi kalau pengunjung memang memilih tab atau kavling C.
  const pilihC = c.opsiDipilih || c.terpilih.some((x) => x.id[0] === "C") ? c.opsi : "";
  if (pilihC && (opsiTerakhir !== pilihC || !isian.minat)) { isian.minat = opsiTerakhir = pilihC; }
  kolom.forEach((e) => (e.value = isian[e.id]));
  if (isian.minat) $("#minat-" + isian.minat).checked = true;

  const tulis = () => {
    kolom.forEach((e) => (isian[e.id] = e.value));
    isian.minat = $("[name=minat]:checked")?.value || "";
    const [pt, kota, nama] = kolom.map((e) => bersih(e) || "…"), k = c.terpilih;
    const adaC = !k.length || k.some((x) => x.id[0] === "C");
    const pesan = [
      `Halo, saya ${nama} dari ${pt}, ${kota}.`,
      "Kami berminat pada lahan Manarap Baru dan ingin menanyakan harga khusus untuk pengembang.",
      k.length ? `Kavling: ${daftar(k)} (${k.length} kavling, ${c.luas(c.jumlahLuas(k))}${k.some((x) => x.id[0] === "C") ? `, nomor C menurut denah ${c.opsi}` : ""}).` : "",
      adaC && isian.minat ? `Pilihan Blok C: ${{ komersial: "komersial (10 × 15 m)", subsidi: "subsidi (8 × 15 m)", keduanya: "komersial dan subsidi" }[isian.minat]}.` : "",
    ].filter(Boolean).join("\n");
    $(".pesan").textContent = pesan;
    $(".kirim").href = `https://wa.me/${c.tujuan}?text=${encodeURIComponent(pesan)}`;
  };
  $("form").addEventListener("input", () => { kolom.forEach((e) => bersih(e) && e.removeAttribute("aria-invalid")); $(".salah").textContent = ""; tulis(); });
  $("form").addEventListener("submit", (e) => { e.preventDefault(); $(".kirim").click(); });
  $(".kirim").addEventListener("click", (e) => {
    const kosong = kolom.filter((x) => !bersih(x));
    if (!kosong.length) return;
    e.preventDefault();
    kosong.forEach((x) => x.setAttribute("aria-invalid", "true"));
    $(".salah").textContent = "Lengkapi dulu: " + kosong.map((x) => ({ perusahaan: "nama perusahaan", kota: "kota/kabupaten", nama: "nama Anda" })[x.id]).join(", ") + ".";
    kosong[0].focus();
  });
  tulis();
}

window.PENGEMBANG = {
  dialog: (c) => isi[c.view](c),
  pasang(dialog, c) { if (c.view === "contact") pasangForm(dialog, c); },
};
}
