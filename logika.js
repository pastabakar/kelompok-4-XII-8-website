// Data Jadwal Kapal
const jadwalData = [
  {
    id: 1,
    asal: "Dufa-Dufa, Tobelo",
    tujuan: "Pulau Kakara",
    kapal: "Speedboat Bahari 02",
    status: "AMAN",
    jam: "07:00 WIT",
    durasi: "15 menit",
    penumpang: 9,
    kapasitas: 12,
    harga: 25000
  },
  {
    id: 2,
    asal: "Dufa-Dufa, Tobelo",
    tujuan: "Pulau Kumo",
    kapal: "Speedboat Lintas Pulau",
    status: "AMAN",
    jam: "07:30 WIT",
    durasi: "20 menit",
    penumpang: 10,
    kapasitas: 10,
    harga: 30000
  },
  {
    id: 3,
    asal: "Dufa-Dufa, Tobelo",
    tujuan: "Pulau Tolonuo",
    kapal: "Speedboat Bahari 05",
    status: "WASPADA",
    jam: "08:15 WIT",
    durasi: "25 menit",
    penumpang: 4,
    kapasitas: 12,
    harga: 30000
  },
  {
    id: 4,
    asal: "Pelabuhan Tobelo",
    tujuan: "Morotai",
    kapal: "Feri Halut Jaya",
    status: "DITUNDA",
    jam: "09:00 WIT",
    durasi: "1 jam 38 menit",
    penumpang: 22,
    kapasitas: 40,
    harga: 60000
  }
];

let tiketDipilih = null;

function renderJadwal() {
  const container = document.getElementById("jadwal-container");
  const totalEl = document.getElementById("total-jadwal");
  
  if (!container) return;

  if (totalEl) {
    totalEl.textContent = `${jadwalData.length} keberangkatan`;
  }

  container.innerHTML = jadwalData.map(item => {
    const sisa = item.kapasitas - item.penumpang;
    const isPenuh = sisa === 0;
    const isDitunda = item.status === "DITUNDA";
    const persentase = (item.penumpang / item.kapasitas) * 100;

    const nominalHarga = Number(String(item.harga).replace(/[^0-9]/g, '')) || 0;
    const hargaFormatted = nominalHarga.toLocaleString('id-ID');

    let badgeStyle = "bg-emerald-100 text-emerald-800";
    if (item.status === "WASPADA") badgeStyle = "bg-amber-100 text-amber-800";
    if (item.status === "DITUNDA") badgeStyle = "bg-red-100 text-red-800";

    return `
      <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
        <div class="flex justify-between items-start">
          <div class="space-y-1">
            <div class="flex items-center text-sm font-bold text-gray-800 space-x-1">
              <i class="fa-solid fa-location-dot text-[#b34b32] text-xs"></i>
              <span>${item.asal}</span>
              <span class="text-gray-400 font-normal">&gt;</span>
              <span>${item.tujuan}</span>
            </div>
            <p class="text-xs text-gray-400">${item.kapal}</p>
          </div>
          <span class="${badgeStyle} text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">${item.status}</span>
        </div>

        <div class="flex items-center space-x-4 text-xs text-gray-500">
          <div class="flex items-center space-x-1">
            <i class="fa-regular fa-clock"></i>
            <span>${item.jam}</span>
          </div>
          <div class="flex items-center space-x-1">
            <i class="fa-solid fa-paper-plane"></i>
            <span>${item.durasi}</span>
          </div>
        </div>

        <div class="space-y-1">
          <div class="flex justify-between text-[11px] text-gray-500">
            <span><i class="fa-solid fa-users text-xs mr-1"></i>${item.penumpang}/${item.kapasitas} penumpang</span>
            <span class="${isPenuh ? 'text-red-500 font-semibold' : 'text-gray-400'}">
              ${isPenuh ? 'Penuh' : `${sisa} kursi tersisa`}
            </span>
          </div>
          <div class="w-full bg-gray-100 rounded-full h-1.5">
            <div class="${isPenuh ? 'bg-red-800' : 'bg-emerald-700'} h-1.5 rounded-full transition-all duration-300" style="width: ${persentase}%"></div>
          </div>
        </div>

        <div class="flex justify-between items-center pt-2 border-t border-gray-50">
          <div class="text-base font-bold text-gray-900">Rp${hargaFormatted}</div>
          
          <button 
            onclick="bukaModalBayar(${item.id})"
            ${isPenuh || isDitunda ? 'disabled' : ''} 
            class="${isPenuh || isDitunda ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#b34b32] hover:bg-[#963c26] text-white'} px-5 py-1.5 rounded-full text-xs font-semibold transition shadow-sm">
            ${isDitunda ? 'Ditunda' : (isPenuh ? 'Penuh' : 'Pesan')}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function bukaModalBayar(id) {
  tiketDipilih = jadwalData.find(j => j.id === id);
  if (!tiketDipilih || tiketDipilih.penumpang >= tiketDipilih.kapasitas) return;

  const nominalHarga = Number(String(tiketDipilih.harga).replace(/[^0-9]/g, '')) || 0;

  const detailEl = document.getElementById("detail-pesanan");
  if (detailEl) {
    detailEl.innerHTML = `
      <div class="flex justify-between font-bold text-gray-800 text-sm">
        <span>${tiketDipilih.kapal}</span>
        <span class="text-[#b34b32]">Rp${nominalHarga.toLocaleString('id-ID')}</span>
      </div>
      <div class="text-gray-600 font-medium">${tiketDipilih.asal} &rarr; ${tiketDipilih.tujuan}</div>
      <div class="text-gray-400 text-[11px]">Keberangkatan: Pukul ${tiketDipilih.jam}</div>
    `;
  }

  const modalBayar = document.getElementById("modal-bayar");
  if (modalBayar) {
    modalBayar.classList.remove("hidden");
    modalBayar.classList.add("flex");
  }
}

function tutupModalBayar() {
  const modalBayar = document.getElementById("modal-bayar");
  if (modalBayar) {
    modalBayar.classList.add("hidden");
    modalBayar.classList.remove("flex");
  }
}

function prosesPembayaran() {
  if (!tiketDipilih) return;

  tiketDipilih.penumpang += 1;
  
  const tiketBaru = {
    ...tiketDipilih,
    kodeBooking: "TBL-" + Math.floor(100000 + Math.random() * 900000),
    tanggalPesan: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
    statusTiket: "SIAP BERANGKAT"
  };

  riwayatTiket.push(tiketBaru);

  renderJadwal();
  tutupModalBayar();

  const modalSukses = document.getElementById("modal-sukses");
  if (modalSukses) {
    modalSukses.classList.remove("hidden");
    modalSukses.classList.add("flex");
  }
}

function tutupModalSukses() {
  const modalSukses = document.getElementById("modal-sukses");
  if (modalSukses) {
    modalSukses.classList.add("hidden");
    modalSukses.classList.remove("flex");
  }
  tiketDipilih = null;
}

let riwayatTiket = [];

function pindahTab(namaTab) {
  const semuaTab = document.querySelectorAll('.tab-content');
  semuaTab.forEach(tab => tab.classList.add('hidden'));

  const tabTarget = document.getElementById(`tab-${namaTab}`);
  if (tabTarget) {
    tabTarget.classList.remove('hidden');
  }

  const semuaNav = document.querySelectorAll('.nav-btn');
  semuaNav.forEach(btn => {
    btn.classList.remove('text-[#b34b32]');
    btn.classList.add('text-gray-400');
  });

  const navAktif = document.getElementById(`nav-${namaTab}`);
  if (navAktif) {
    navAktif.classList.remove('text-gray-400');
    navAktif.classList.add('text-[#b34b32]');
  }

  if (namaTab === 'tiket') {
    renderTiketSaya();
  }
}

function renderTiketSaya() {
  const container = document.getElementById("konten-tiket-saya");
  if (!container) return;

  if (riwayatTiket.length === 0) {
    // Tampilan jika belum ada tiket yang dipesan
    container.innerHTML = `
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center space-y-2">
        <div class="w-12 h-12 bg-orange-100 text-[#b34b32] rounded-full flex items-center justify-center mx-auto text-xl">
          <i class="fa-solid fa-ticket"></i>
        </div>
        <p class="text-sm font-semibold text-gray-700">Belum Ada Tiket Aktif</p>
        <p class="text-xs text-gray-400">Pesan tiket perjalanan Anda melalui tab Beranda.</p>
      </div>
    `;
  } else {
    // Tampilan kartu e-tiket lengkap dengan status
    container.innerHTML = riwayatTiket.map(tiket => {
      const nominalHarga = Number(String(tiket.harga).replace(/[^0-9]/g, '')) || 0;
      
      return `
        <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3 mb-3">
          <!-- Header Tiket & Status -->
          <div class="flex justify-between items-center pb-2 border-b border-gray-100">
            <div>
              <span class="text-[10px] text-gray-400 uppercase tracking-wider block">Kode Booking</span>
              <span class="text-xs font-bold text-gray-800">${tiket.kodeBooking}</span>
            </div>
            <span class="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
              ${tiket.statusTiket}
            </span>
          </div>

          <!-- Rute & Nama Kapal -->
          <div class="space-y-1">
            <h3 class="text-sm font-bold text-gray-800">${tiket.kapal}</h3>
            <div class="flex items-center text-xs text-gray-600 space-x-1">
              <i class="fa-solid fa-location-dot text-[#b34b32] text-[10px]"></i>
              <span>${tiket.asal}</span>
              <span class="text-gray-400">&rarr;</span>
              <span>${tiket.tujuan}</span>
            </div>
          </div>

          <!-- Info Keberangkatan & Harga -->
          <div class="flex justify-between items-center text-xs bg-gray-50 p-2.5 rounded-xl text-gray-600">
            <div class="space-y-0.5">
              <p class="text-[10px] text-gray-400">Jam Keberangkatan</p>
              <p class="font-semibold text-gray-800"><i class="fa-regular fa-clock mr-1"></i>${tiket.jam}</p>
            </div>
            <div class="text-right space-y-0.5">
              <p class="text-[10px] text-gray-400">Total Bayar</p>
              <p class="font-bold text-[#b34b32]">Rp${nominalHarga.toLocaleString('id-ID')}</p>
            </div>
          </div>

          <!-- Footer Tanggal Pemesanan -->
          <div class="text-[10px] text-gray-400 text-right pt-1">
            Dipesan pada: ${tiket.tanggalPesan}
          </div>
        </div>
      `;
    }).join('');
  }
}

renderJadwal();
document.addEventListener("DOMContentLoaded", renderJadwal);