import React, { useState, useMemo } from 'react';
import {
  Sprout,
  MapPin,
  MessageCircle,
  Leaf,
  ShieldCheck,
  PackageCheck,
  Building2,
  MapPinned,
  Menu,
  X,
  Lock,
  ArrowLeft,
  Plus,
  Trash2,
  LogOut,
  CheckCircle2,
  Clock,
  AlertCircle,
  Users,
  ShoppingBag,
  Settings,
  Image as ImageIcon,
  Upload,
  Camera,
  Pencil
} from 'lucide-react';

// Pengaturan awal website (bisa diubah dari Panel Admin)
const INITIAL_SETTINGS = {
  siteTitle: 'Kebun Sumber Hijau',
  slogan: 'Penyedia Bibit & Hasil Tanam Berkualitas Langsung dari Kebun',
  subSlogan: 'Menyediakan berbagai varietas tanaman hias, bibit buah unggul, dan hasil kebun segar yang dirawat secara alami dengan pengemasan aman hingga tujuan.',
  logoUrl: '',
  heroImageUrl: 'https://placehold.co/1600x900/14532d/dcfce7?text=Foto+Utama+Kebun+atau+Hasil+Panen',
  waNumber: '6281234567890',
  address: 'Jl. Raya Kebun Indah No. 12, Bogor, Jawa Barat • Buka Setiap Hari 08.00 – 17.00 WIB',
  ownerName: 'Bapak Budi Santoso',
  ownerRole: 'Pemilik & Pembudidaya (Sejak 2018)',
  ownerPhoto: 'https://placehold.co/600x600/e7e5e4/44403c?text=Foto+Pemilik+di+Kebun',
  ownerStory: 'Berawal dari hobi bercocok tanam di pekarangan rumah, Kebun Sumber Hijau kini berkembang menjadi penyedia bibit buah unggul dan tanaman hias yang telah dipercaya oleh pelanggan perorangan, kafe, hotel, hingga proyek penghijauan instansi.'
};

// Helper: konversi file gambar lokal (HP/Laptop) ke Base64 agar bisa langsung tampil
const readFileAsDataUrl = (file, callback) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => callback(e.target.result);
  reader.readAsDataURL(file);
};

// Data awal (sebagai simulasi database / state terpusat)
const INITIAL_TANAMAN = [
  {
    id: 1,
    nama: 'Alpukat Aligator Jumbo',
    kategori: 'buah',
    status: 'Tersedia',
    deskripsi: 'Bibit hasil sambung pucuk tinggi 60–80 cm, cepat berbuah dan daging buah tebal.',
    gambar: 'https://placehold.co/600x450/dcfce7/166534?text=Alpukat+Aligator'
  },
  {
    id: 2,
    nama: 'Monstera Deliciosa',
    kategori: 'hias',
    status: 'Tersedia',
    deskripsi: 'Cocok untuk dekorasi ruang tamu, kafe, maupun area semi-outdoor agar tampak estetik.',
    gambar: 'https://placehold.co/600x450/dcfce7/166534?text=Monstera+Deliciosa'
  },
  {
    id: 3,
    nama: 'Jeruk Santang Madu',
    kategori: 'buah',
    status: 'Pre-Order',
    deskripsi: 'Sangat cocok ditanam di dalam pot (tabulampot), rasa buah manis segar dan rajin berbuah.',
    gambar: 'https://placehold.co/600x450/fef3c7/92400e?text=Jeruk+Santang+Madu'
  },
  {
    id: 4,
    nama: 'Paket Bibit Cabai & Tomat',
    kategori: 'sayur',
    status: 'Tersedia',
    deskripsi: 'Siap tanam dalam polybag untuk kebutuhan dapur rumah tangga maupun skala kebun.',
    gambar: 'https://placehold.co/600x450/dcfce7/166534?text=Cabai+Rawit+Organik'
  },
  {
    id: 5,
    nama: 'Aglonema Suksom Jaipong',
    kategori: 'hias',
    status: 'Tersedia',
    deskripsi: 'Warna daun merah cerah merona, akar sehat, dan mudah dirawat di dalam ruangan.',
    gambar: 'https://placehold.co/600x450/dcfce7/166534?text=Aglonema+Suksom'
  },
  {
    id: 6,
    nama: 'Selada & Pakcoy Hidroponik',
    kategori: 'sayur',
    status: 'Tersedia',
    deskripsi: 'Hasil panen segar bebas pestisida, dipetik langsung saat hari pengiriman.',
    gambar: 'https://placehold.co/600x450/dcfce7/166534?text=Sayur+Hidroponik'
  }
];

const INITIAL_KLIEN = [
  { id: 1, nama: 'Kopi Senja Kafe', keterangan: 'Tanaman Hias' },
  { id: 2, nama: 'Villa Asri Lembang', keterangan: 'Penghijauan Area' },
  { id: 3, nama: 'Resto Dapur Bumi', keterangan: 'Sayuran Segar' },
  { id: 4, nama: 'Toko Tani Makmur', keterangan: 'Reseller Bibit Buah' }
];

const INITIAL_PESANAN = [
  { id: 1, pembeli: 'Ibu Rina', kota: 'Jakarta Selatan', wilayah: 'Jabodetabek', tanaman: 'Monstera Deliciosa' },
  { id: 2, pembeli: 'Kopi Senja Kafe', kota: 'Bandung', wilayah: 'Jawa Barat & Tengah', tanaman: 'Aglonema Suksom Jaipong' },
  { id: 3, pembeli: 'Pak Hendra', kota: 'Surabaya', wilayah: 'Jawa Timur & Luar Jawa', tanaman: 'Alpukat Aligator Jumbo' },
  { id: 4, pembeli: 'Villa Asri', kota: 'Bogor', wilayah: 'Jabodetabek', tanaman: 'Jeruk Santang Madu' },
  { id: 5, pembeli: 'Resto Dapur Bumi', kota: 'Yogyakarta', wilayah: 'Jawa Barat & Tengah', tanaman: 'Selada & Pakcoy Hidroponik' },
  { id: 6, pembeli: 'Ibu Dewi', kota: 'Denpasar (Bali)', wilayah: 'Jawa Timur & Luar Jawa', tanaman: 'Monstera Deliciosa' }
];

const INITIAL_GALERI = [
  {
    id: 1,
    judul: 'Pengiriman 20 Bibit Alpukat ke Surabaya',
    nama: 'Pak Hendra',
    kota: 'Surabaya',
    testimoni: 'Bibit sampai dalam kondisi segar, packing kayu sangat rapi dan aman.',
    foto: 'https://placehold.co/600x450/dcfce7/166534?text=Bukti+Kirim+Surabaya'
  },
  {
    id: 2,
    judul: 'Dekorasi Taman Kopi Senja Kafe',
    nama: 'Kopi Senja Kafe',
    kota: 'Bandung',
    testimoni: 'Sudah langganan 2 tahun untuk kebutuhan tanaman hias kafe kami.',
    foto: 'https://placehold.co/600x450/e0f2fe/0369a1?text=Testimoni+Kopi+Senja'
  },
  {
    id: 3,
    judul: 'Penghijauan Area Villa Asri',
    nama: 'Villa Asri',
    kota: 'Bogor',
    testimoni: 'Pelayanan ramah, tanaman sesuai foto dan kualitas daun sangat bagus.',
    foto: 'https://placehold.co/600x450/fef3c7/92400e?text=Proyek+Villa+Asri'
  }
];

// Label kategori yang rapi
const KATEGORI_LABEL = {
  buah: 'Bibit Buah',
  hias: 'Tanaman Hias',
  sayur: 'Sayuran'
};

// Warna badge status stok
const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'Tersedia':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Pre-Order':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Habis':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    default:
      return 'bg-stone-100 text-stone-700 border-stone-200';
  }
};

export default function App() {
  // State navigasi halaman: 'landing' | 'login' | 'admin'
  const [page, setPage] = useState('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // State data terpusat (otomatis sinkron antara Admin dan Landing Page)
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [tanamanList, setTanamanList] = useState(INITIAL_TANAMAN);
  const [klienList, setKlienList] = useState(INITIAL_KLIEN);
  const [pesananList, setPesananList] = useState(INITIAL_PESANAN);
  const [galeriList, setGaleriList] = useState(INITIAL_GALERI);

  // Hitung kota unik per wilayah secara otomatis dari data pesanan
  const kotaPerWilayah = useMemo(() => {
    const groups = {
      'Jabodetabek': new Set(),
      'Jawa Barat & Tengah': new Set(),
      'Jawa Timur & Luar Jawa': new Set()
    };
    pesananList.forEach((p) => {
      if (!groups[p.wilayah]) groups[p.wilayah] = new Set();
      groups[p.wilayah].add(p.kota);
    });
    return groups;
  }, [pesananList]);

  const totalKotaUnik = useMemo(() => {
    return new Set(pesananList.map((p) => p.kota)).size;
  }, [pesananList]);

  // Handler navigasi aman
  const openAdminArea = () => {
    setPage(isAuthenticated ? 'admin' : 'login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPage('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch case untuk navigasi antar halaman
  switch (page) {
    case 'login':
      return (
        <LoginPage
          onBack={() => setPage('landing')}
          onSuccess={() => {
            setIsAuthenticated(true);
            setPage('admin');
          }}
        />
      );
    case 'admin':
      return (
        <AdminPanel
          settings={settings}
          setSettings={setSettings}
          tanamanList={tanamanList}
          setTanamanList={setTanamanList}
          klienList={klienList}
          setKlienList={setKlienList}
          pesananList={pesananList}
          setPesananList={setPesananList}
          galeriList={galeriList}
          setGaleriList={setGaleriList}
          onBackToSite={() => setPage('landing')}
          onLogout={handleLogout}
        />
      );
    default:
      return (
        <LandingPage
          settings={settings}
          tanamanList={tanamanList}
          klienList={klienList}
          galeriList={galeriList}
          kotaPerWilayah={kotaPerWilayah}
          totalKotaUnik={totalKotaUnik}
          onOpenAdmin={openAdminArea}
        />
      );
  }
}

/* =========================================================================
   KOMPONEN 1: LANDING PAGE (Halaman Utama Publik)
   ========================================================================= */
function LandingPage({ settings, tanamanList, klienList, galeriList, kotaPerWilayah, totalKotaUnik, onOpenAdmin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filterKategori, setFilterKategori] = useState('semua');

  const filteredTanaman = useMemo(() => {
    if (filterKategori === 'semua') return tanamanList;
    return tanamanList.filter((item) => item.kategori === filterKategori);
  }, [tanamanList, filterKategori]);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans antialiased">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#top" className="flex items-center gap-2 font-bold text-lg text-emerald-800">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center overflow-hidden shrink-0">
                {settings.logoUrl ? (
                  <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <Sprout className="w-5 h-5" />
                )}
              </div>
              <span className="truncate max-w-[180px] sm:max-w-none">{settings.siteTitle}</span>
            </a>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
              <a href="#profil" className="hover:text-emerald-700 transition">Profil</a>
              <a href="#katalog" className="hover:text-emerald-700 transition">Katalog Tanaman</a>
              <a href="#klien" className="hover:text-emerald-700 transition">Klien & Bukti</a>
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-stone-500 hover:text-emerald-700 transition cursor-pointer"
                title="Halaman khusus pemilik kebun"
              >
                <Lock className="w-4 h-4" />
                Admin
              </button>
              <a
                href="#kontak"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full transition shadow-sm flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Hubungi WA
              </a>
            </nav>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-4 space-y-2 shadow-lg">
            <a href="#profil" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-700 font-medium">Profil Pemilik</a>
            <a href="#katalog" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-700 font-medium">Katalog Tanaman</a>
            <a href="#klien" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-700 font-medium">Klien & Jangkauan Kota</a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full text-left py-2 text-stone-600 font-medium flex items-center gap-2"
            >
              <Lock className="w-4 h-4" /> Login Admin
            </button>
            <a href="#kontak" onClick={() => setMobileMenuOpen(false)} className="block mt-2 text-center bg-emerald-600 text-white py-2.5 rounded-xl font-medium">
              Hubungi via WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* 1. Hero Section */}
      <section id="top" className="relative bg-emerald-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={settings.heroImageUrl}
            alt="Latar Belakang Kebun"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/40 to-transparent" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl text-left flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/80 border border-emerald-500/40 text-emerald-100 text-xs sm:text-sm font-medium mb-6">
              <MapPin className="w-3.5 h-3.5" />
              Siap Kirim ke Berbagai Kota di Indonesia
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-5">
              {settings.slogan}
            </h1>
            <p className="text-base sm:text-lg text-emerald-100 mb-8 leading-relaxed">
              {settings.subSlogan}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#katalog"
                className="inline-flex justify-center items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3.5 rounded-xl transition shadow-lg"
              >
                <Leaf className="w-5 h-5" />
                Lihat Koleksi Tanaman
              </a>
              <a
                href={`https://wa.me/${settings.waNumber}?text=${encodeURIComponent(
                  `Halo ${settings.siteTitle}, saya ingin tanya seputar katalog tanaman.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3.5 rounded-xl transition backdrop-blur-sm"
              >
                <MessageCircle className="w-5 h-5" />
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Highlight Angka (Otomatis ter-update dari State React!) */}
      <section className="relative -mt-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 bg-white p-5 sm:p-8 rounded-2xl shadow-xl border border-stone-100">
          <div className="text-center p-2">
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">{tanamanList.length}</p>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 font-medium">Jenis Tanaman</p>
          </div>
          <div className="text-center p-2 border-l border-stone-100">
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">{klienList.length}+</p>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 font-medium">Klien Mitra</p>
          </div>
          <div className="text-center p-2 md:border-l border-stone-100">
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">{totalKotaUnik}</p>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 font-medium">Kota Terjangkau</p>
          </div>
          <div className="text-center p-2 border-l border-stone-100">
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">100%</p>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 font-medium">Garansi Segar</p>
          </div>
        </div>
      </section>

      {/* 3. Profil Pemilik */}
      <section id="profil" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3] lg:aspect-square bg-stone-200">
              <img
                src={settings.ownerPhoto}
                alt={settings.ownerName}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-3.5 rounded-xl shadow-md">
                <p className="font-bold text-stone-900 text-sm">{settings.ownerName}</p>
                <p className="text-xs text-stone-600">{settings.ownerRole}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-emerald-700 font-semibold text-sm uppercase tracking-wider">Tentang Kami</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 leading-tight">
              Dirawat dengan Telaten, Siap Menghijaukan Ruang & Lahan Anda
            </h2>
            <p className="text-stone-600 leading-relaxed whitespace-pre-line">
              {settings.ownerStory}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm">Kualitas Terjamin</h3>
                  <p className="text-xs text-stone-500 mt-0.5">Bibit dipilih dari indukan sehat & unggul.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700 shrink-0">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm">Packing Aman Luar Kota</h3>
                  <p className="text-xs text-stone-500 mt-0.5">Menggunakan kardus tebal & media lembap.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Katalog Tanaman */}
      <section id="katalog" className="py-16 sm:py-24 bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-emerald-700 font-semibold text-sm uppercase tracking-wider">Katalog Produk</span>
              <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 mt-1">Koleksi Tanaman Kami</h2>
              <p className="text-stone-600 mt-2 text-sm sm:text-base">Pilih kategori di bawah ini untuk melihat ketersediaan stok.</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'semua', label: 'Semua' },
                { key: 'buah', label: 'Bibit Buah' },
                { key: 'hias', label: 'Tanaman Hias' },
                { key: 'sayur', label: 'Sayuran' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilterKategori(tab.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                    filterKategori === tab.key
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTanaman.map((item) => (
              <article
                key={item.id}
                className="bg-stone-50 rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-stone-200 overflow-hidden">
                  <img
                    src={item.gambar}
                    alt={item.nama}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <span
                    className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border shadow-sm ${getStatusBadgeClass(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-emerald-700 uppercase tracking-wide">
                    {KATEGORI_LABEL[item.kategori] || item.kategori}
                  </p>
                  <h3 className="font-bold text-lg text-stone-900 mt-1">{item.nama}</h3>
                  <p className="text-sm text-stone-600 mt-2 flex-1">{item.deskripsi}</p>
                  <a
                    href={`https://wa.me/${settings.waNumber}?text=${encodeURIComponent(
                      `Halo ${settings.siteTitle}, apakah ${item.nama} masih tersedia?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full inline-flex justify-center items-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white font-semibold text-sm transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Tanya Harga / Stok
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Daftar Klien, Jangkauan Kota & Galeri Testimoni */}
      <section id="klien" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-emerald-700 font-semibold text-sm uppercase tracking-wider">Bukti & Pengiriman</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 mt-1">Klien, Testimoni & Jangkauan Kota</h2>
          <p className="text-stone-600 mt-2 text-sm sm:text-base">
            Kami telah dipercaya oleh berbagai pelanggan dan rutin mengirimkan pesanan ke berbagai kota di Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Klien */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">Klien & Mitra Kami</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {klienList.map((klien) => (
                <div key={klien.id} className="p-4 rounded-xl bg-stone-50 border border-stone-100 text-center">
                  <p className="font-semibold text-stone-800 text-sm">{klien.nama}</p>
                  <p className="text-xs text-stone-500 mt-0.5">{klien.keterangan}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-stone-500 mt-5 text-center italic">
              *Dan ratusan pelanggan perorangan di berbagai daerah.
            </p>
          </div>

          {/* Kota Pembeli (Otomatis dari riwayat pesanan) */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                <MapPinned className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">Daerah & Kota Pembeli</h3>
            </div>
            <div className="space-y-4">
              {Object.entries(kotaPerWilayah).map(([wilayah, kotaSet]) => (
                <div key={wilayah}>
                  <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">{wilayah}</p>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(kotaSet).map((kota) => (
                      <span
                        key={kota}
                        className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-100"
                      >
                        {kota}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Galeri Bukti Pengiriman & Testimoni Pembeli */}
        {galeriList.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-stone-900">Galeri Bukti & Testimoni Pembeli</h3>
                <p className="text-xs text-stone-500">Dokumentasi nyata pengiriman dan kepuasan mitra tetap kami.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galeriList.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm flex flex-col">
                  <div className="aspect-[4/3] bg-stone-200 overflow-hidden">
                    <img src={item.foto} alt={item.judul} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h4 className="font-bold text-stone-900 text-sm">{item.judul}</h4>
                    <p className="text-xs text-stone-600 italic mt-2 flex-1">"{item.testimoni}"</p>
                    <p className="text-xs font-semibold text-emerald-700 mt-3 pt-3 border-t border-stone-100">
                      — {item.nama}, {item.kota}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 6. CTA Penutup */}
      <section id="kontak" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="bg-emerald-800 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold mb-4">Tertarik Memesan Tanaman Kami?</h2>
            <p className="text-emerald-100 mb-8 text-sm sm:text-base leading-relaxed">
              Konsultasikan kebutuhan bibit atau tanaman untuk halaman rumah, kafe, maupun proyek Anda langsung dengan pemilik kebun.
            </p>
            <a
              href={`https://wa.me/${settings.waNumber}?text=${encodeURIComponent(
                `Halo ${settings.siteTitle}, saya ingin berkonsultasi mengenai pemesanan tanaman.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-emerald-900 hover:bg-emerald-50 font-bold px-8 py-4 rounded-xl transition shadow-lg"
            >
              <MessageCircle className="w-5 h-5 text-emerald-600" />
              Chat WhatsApp Sekarang
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-10 border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Sprout className="w-5 h-5 text-emerald-500" />
            <span>{settings.siteTitle}</span>
          </div>
          <p className="text-center md:text-left">{settings.address}</p>
          <p>&copy; 2026 Hak Cipta Dilindungi</p>
        </div>
      </footer>
    </div>
  );
}

/* =========================================================================
   KOMPONEN 2: HALAMAN LOGIN ADMIN
   ========================================================================= */
function LoginPage({ onBack, onSuccess }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulasi PIN demo (di aplikasi asli wajib pakai backend auth)
    if (pin === '1234') {
      setError('');
      onSuccess();
    } else {
      setError('PIN salah. Untuk demo ini gunakan PIN: 1234');
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-stone-200 p-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-800 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Website
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-stone-900">Login Panel Admin</h1>
            <p className="text-xs text-stone-500">Kebun Sumber Hijau</p>
          </div>
        </div>

        <p className="text-sm text-stone-600 mt-4 mb-6">
          Masukkan PIN pemilik kebun untuk mengelola katalog tanaman, daftar klien, dan data pembeli.
          <span className="block mt-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-100">
            PIN Demo: <strong>1234</strong>
          </span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">PIN Akses</label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Masukkan 4 digit PIN"
              className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              autoFocus
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition shadow-sm cursor-pointer"
          >
            Masuk ke Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}

/* =========================================================================
   KOMPONEN 3: PANEL ADMIN (Halaman Terpisah)
   ========================================================================= */
function AdminPanel({
  settings,
  setSettings,
  tanamanList,
  setTanamanList,
  klienList,
  setKlienList,
  pesananList,
  setPesananList,
  galeriList,
  setGaleriList,
  onBackToSite,
  onLogout
}) {
  const [activeTab, setActiveTab] = useState('pengaturan'); // 'pengaturan' | 'tanaman' | 'klien' | 'pesanan' | 'galeri'

  // Form state Tanaman
  const [editingTanamanId, setEditingTanamanId] = useState(null);
  const [newTanaman, setNewTanaman] = useState({
    nama: '',
    kategori: 'buah',
    status: 'Tersedia',
    deskripsi: '',
    gambar: ''
  });

  // Form state Klien
  const [newKlien, setNewKlien] = useState({ nama: '', keterangan: '' });

  // Form state Pesanan / Pembeli
  const [newPesanan, setNewPesanan] = useState({
    pembeli: '',
    kota: '',
    wilayah: 'Jabodetabek',
    tanaman: tanamanList[0]?.nama || ''
  });

  // Form state Galeri Bukti / Testimoni
  const [newGaleri, setNewGaleri] = useState({
    judul: '',
    nama: '',
    kota: '',
    testimoni: '',
    foto: ''
  });

  const handleAddTanaman = (e) => {
    e.preventDefault();
    if (!newTanaman.nama.trim()) return;

    if (editingTanamanId) {
      setTanamanList(
        tanamanList.map((t) =>
          t.id === editingTanamanId
            ? {
                ...t,
                ...newTanaman,
                deskripsi: newTanaman.deskripsi || 'Tanaman sehat dan siap dikirim ke seluruh Indonesia.',
                gambar:
                  newTanaman.gambar ||
                  `https://placehold.co/600x450/dcfce7/166534?text=${encodeURIComponent(newTanaman.nama)}`
              }
            : t
        )
      );
      setEditingTanamanId(null);
    } else {
      const item = {
        id: Date.now(),
        ...newTanaman,
        deskripsi: newTanaman.deskripsi || 'Tanaman sehat dan siap dikirim ke seluruh Indonesia.',
        gambar:
          newTanaman.gambar ||
          `https://placehold.co/600x450/dcfce7/166534?text=${encodeURIComponent(newTanaman.nama)}`
      };
      setTanamanList([item, ...tanamanList]);
    }
    setNewTanaman({ nama: '', kategori: 'buah', status: 'Tersedia', deskripsi: '', gambar: '' });
  };

  const handleEditTanaman = (item) => {
    setEditingTanamanId(item.id);
    setNewTanaman({
      nama: item.nama,
      kategori: item.kategori,
      status: item.status,
      deskripsi: item.deskripsi || '',
      gambar: item.gambar || ''
    });
  };

  const handleCancelEditTanaman = () => {
    setEditingTanamanId(null);
    setNewTanaman({ nama: '', kategori: 'buah', status: 'Tersedia', deskripsi: '', gambar: '' });
  };

  const handleChangeStatus = (id, statusBaru) => {
    setTanamanList(tanamanList.map((t) => (t.id === id ? { ...t, status: statusBaru } : t)));
  };

  const handleDeleteTanaman = (id) => {
    setTanamanList(tanamanList.filter((t) => t.id !== id));
    if (editingTanamanId === id) {
      handleCancelEditTanaman();
    }
  };

  const handleAddKlien = (e) => {
    e.preventDefault();
    if (!newKlien.nama.trim()) return;
    setKlienList([{ id: Date.now(), nama: newKlien.nama, keterangan: newKlien.keterangan || 'Mitra Kebun' }, ...klienList]);
    setNewKlien({ nama: '', keterangan: '' });
  };

  const handleDeleteKlien = (id) => {
    setKlienList(klienList.filter((k) => k.id !== id));
  };

  const handleAddPesanan = (e) => {
    e.preventDefault();
    if (!newPesanan.pembeli.trim() || !newPesanan.kota.trim()) return;
    setPesananList([{ id: Date.now(), ...newPesanan }, ...pesananList]);
    setNewPesanan({ pembeli: '', kota: '', wilayah: 'Jabodetabek', tanaman: tanamanList[0]?.nama || '' });
  };

  const handleDeletePesanan = (id) => {
    setPesananList(pesananList.filter((p) => p.id !== id));
  };

  const handleAddGaleri = (e) => {
    e.preventDefault();
    if (!newGaleri.judul.trim() || !newGaleri.nama.trim()) return;
    setGaleriList([
      {
        id: Date.now(),
        ...newGaleri,
        foto:
          newGaleri.foto ||
          `https://placehold.co/600x450/dcfce7/166534?text=${encodeURIComponent(newGaleri.judul)}`
      },
      ...galeriList
    ]);
    setNewGaleri({ judul: '', nama: '', kota: '', testimoni: '', foto: '' });
  };

  const handleDeleteGaleri = (id) => {
    setGaleriList(galeriList.filter((g) => g.id !== id));
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      {/* Topbar Admin */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center overflow-hidden">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <Sprout className="w-5 h-5" />
              )}
            </div>
            <div>
              <h1 className="font-bold text-stone-900 leading-none">Panel Admin</h1>
              <p className="text-xs text-stone-500 mt-0.5">{settings.siteTitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 rounded-lg transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Lihat Website</span>
            </button>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-rose-600 px-3 py-2 rounded-lg hover:bg-stone-100 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Ringkasan */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-100 text-emerald-700">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-stone-500 font-medium">Total Jenis Tanaman</p>
              <p className="text-2xl font-bold text-stone-900">{tanamanList.length}</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-700">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-stone-500 font-medium">Total Klien Mitra</p>
              <p className="text-2xl font-bold text-stone-900">{klienList.length}</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-100 text-amber-700">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-stone-500 font-medium">Riwayat Pesanan</p>
              <p className="text-2xl font-bold text-stone-900">{pesananList.length}</p>
            </div>
          </div>
        </div>

        {/* Navigasi Tab Admin */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: 'pengaturan', label: 'Pengaturan Website & Profil', icon: Settings },
            { id: 'tanaman', label: 'Stok & Foto Tanaman', icon: Leaf },
            { id: 'galeri', label: 'Galeri & Testimoni', icon: Camera },
            { id: 'klien', label: 'Klien & Mitra', icon: Building2 },
            { id: 'pesanan', label: 'Pembeli & Kota', icon: ShoppingBag }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Konten Tab: Pengaturan Website & Profil Pemilik */}
        {activeTab === 'pengaturan' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
              <h2 className="font-bold text-lg text-stone-900 border-b border-stone-100 pb-3">
                Identitas Website (Judul, Logo & Slogan)
              </h2>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Judul Website / Nama Kebun</label>
                <input
                  type="text"
                  value={settings.siteTitle}
                  onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Logo Website (Upload dari HP/Laptop)</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center overflow-hidden shrink-0">
                    {settings.logoUrl ? (
                      <img src={settings.logoUrl} alt="Preview Logo" className="w-full h-full object-cover" />
                    ) : (
                      <Sprout className="w-6 h-6 text-emerald-600" />
                    )}
                  </div>
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold cursor-pointer transition">
                    <Upload className="w-4 h-4" />
                    Pilih File Logo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => readFileAsDataUrl(e.target.files[0], (url) => setSettings({ ...settings, logoUrl: url }))}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Slogan Utama (Hero Headline)</label>
                <textarea
                  rows="2"
                  value={settings.slogan}
                  onChange={(e) => setSettings({ ...settings, slogan: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Nomor WhatsApp (Awali dengan 62)</label>
                <input
                  type="text"
                  value={settings.waNumber}
                  onChange={(e) => setSettings({ ...settings, waNumber: e.target.value })}
                  placeholder="6281234567890"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Alamat & Jam Operasional</label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
              <h2 className="font-bold text-lg text-stone-900 border-b border-stone-100 pb-3">
                Profil Pemilik & Cerita Singkat
              </h2>
              <div className="flex items-center gap-4">
                <img
                  src={settings.ownerPhoto}
                  alt="Preview Pemilik"
                  className="w-20 h-20 rounded-2xl object-cover border border-stone-200 shrink-0"
                />
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-stone-700">Foto Pemilik Kebun</p>
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold cursor-pointer transition border border-emerald-200">
                    <Upload className="w-4 h-4" />
                    Ganti Foto Pemilik
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => readFileAsDataUrl(e.target.files[0], (url) => setSettings({ ...settings, ownerPhoto: url }))}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Nama Pemilik</label>
                <input
                  type="text"
                  value={settings.ownerName}
                  onChange={(e) => setSettings({ ...settings, ownerName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Peran / Keterangan Singkat</label>
                <input
                  type="text"
                  value={settings.ownerRole}
                  onChange={(e) => setSettings({ ...settings, ownerRole: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Cerita Singkat Kebun</label>
                <textarea
                  rows="4"
                  value={settings.ownerStory}
                  onChange={(e) => setSettings({ ...settings, ownerStory: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <p className="text-xs text-emerald-700 bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                Semua perubahan di atas <strong>otomatis langsung tampil</strong> di halaman utama. Klik <strong>Lihat Website</strong> di pojok kanan atas untuk mengecek hasilnya.
              </p>
            </div>
          </div>
        )}

        {/* Konten Tab: Stok Tanaman */}
        {activeTab === 'tanaman' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleAddTanaman} className="lg:col-span-4 bg-white p-6 rounded-2xl border border-stone-200 space-y-4 h-fit">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-lg text-stone-900">
                  {editingTanamanId ? 'Edit Tanaman' : 'Tambah Tanaman Baru'}
                </h2>
                {editingTanamanId && (
                  <button
                    type="button"
                    onClick={handleCancelEditTanaman}
                    className="text-xs font-medium text-stone-500 hover:text-stone-800 cursor-pointer"
                  >
                    Batal
                  </button>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Nama Tanaman</label>
                <input
                  type="text"
                  value={newTanaman.nama}
                  onChange={(e) => setNewTanaman({ ...newTanaman, nama: e.target.value })}
                  placeholder="Contoh: Durian Musang King"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Foto Bibit / Tanaman</label>
                <label className="w-full flex flex-col items-center justify-center p-3 border-2 border-dashed border-stone-300 hover:border-emerald-500 rounded-xl cursor-pointer transition bg-stone-50">
                  {newTanaman.gambar ? (
                    <img src={newTanaman.gambar} alt="Preview" className="h-24 w-full object-cover rounded-lg" />
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-stone-500 py-2">
                      <ImageIcon className="w-4 h-4" />
                      <span>Upload Foto Tanaman</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      readFileAsDataUrl(e.target.files[0], (url) => setNewTanaman({ ...newTanaman, gambar: url }))
                    }
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Kategori</label>
                  <select
                    value={newTanaman.kategori}
                    onChange={(e) => setNewTanaman({ ...newTanaman, kategori: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white outline-none"
                  >
                    <option value="buah">Bibit Buah</option>
                    <option value="hias">Tanaman Hias</option>
                    <option value="sayur">Sayuran</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Status Stok</label>
                  <select
                    value={newTanaman.status}
                    onChange={(e) => setNewTanaman({ ...newTanaman, status: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white outline-none"
                  >
                    <option value="Tersedia">Tersedia</option>
                    <option value="Pre-Order">Pre-Order</option>
                    <option value="Habis">Habis</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Deskripsi Singkat</label>
                <textarea
                  rows="3"
                  value={newTanaman.deskripsi}
                  onChange={(e) => setNewTanaman({ ...newTanaman, deskripsi: e.target.value })}
                  placeholder="Tinggi bibit, keunggulan, dll."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition cursor-pointer"
                >
                  {editingTanamanId ? <CheckCircle2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {editingTanamanId ? 'Simpan Perubahan' : 'Simpan ke Katalog'}
                </button>
              </div>
            </form>

            <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 overflow-hidden">
              <div className="p-5 border-b border-stone-100">
                <h2 className="font-bold text-stone-900">Daftar Katalog Saat Ini ({tanamanList.length})</h2>
              </div>
              <div className="divide-y divide-stone-100">
                {tanamanList.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition ${
                      editingTanamanId === item.id ? 'bg-emerald-50/60' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={item.gambar} alt={item.nama} className="w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0" />
                      <div>
                        <p className="font-semibold text-stone-900 text-sm">{item.nama}</p>
                        <p className="text-xs text-stone-500">{KATEGORI_LABEL[item.kategori]}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={item.status}
                        onChange={(e) => handleChangeStatus(item.id, e.target.value)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border outline-none cursor-pointer ${getStatusBadgeClass(
                          item.status
                        )}`}
                      >
                        <option value="Tersedia">Tersedia</option>
                        <option value="Pre-Order">Pre-Order</option>
                        <option value="Habis">Habis</option>
                      </select>
                      <button
                        onClick={() => handleEditTanaman(item)}
                        className="p-2 text-stone-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition cursor-pointer"
                        title="Edit nama, foto & deskripsi"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteTanaman(item.id)}
                        className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                        title="Hapus tanaman"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Konten Tab: Galeri Bukti & Testimoni */}
        {activeTab === 'galeri' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleAddGaleri} className="lg:col-span-4 bg-white p-6 rounded-2xl border border-stone-200 space-y-4 h-fit">
              <h2 className="font-bold text-lg text-stone-900">Tambah Bukti / Testimoni</h2>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Judul Dokumentasi</label>
                <input
                  type="text"
                  value={newGaleri.judul}
                  onChange={(e) => setNewGaleri({ ...newGaleri, judul: e.target.value })}
                  placeholder="Contoh: Kirim 10 Bibit ke Medan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Nama Pembeli</label>
                  <input
                    type="text"
                    value={newGaleri.nama}
                    onChange={(e) => setNewGaleri({ ...newGaleri, nama: e.target.value })}
                    placeholder="Ibu Sari"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Kota</label>
                  <input
                    type="text"
                    value={newGaleri.kota}
                    onChange={(e) => setNewGaleri({ ...newGaleri, kota: e.target.value })}
                    placeholder="Medan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Upload Foto Bukti / Klien</label>
                <label className="w-full flex flex-col items-center justify-center p-3 border-2 border-dashed border-stone-300 hover:border-emerald-500 rounded-xl cursor-pointer transition bg-stone-50">
                  {newGaleri.foto ? (
                    <img src={newGaleri.foto} alt="Preview Bukti" className="h-24 w-full object-cover rounded-lg" />
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-stone-500 py-2">
                      <Camera className="w-4 h-4" />
                      <span>Pilih Foto dari HP/Laptop</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      readFileAsDataUrl(e.target.files[0], (url) => setNewGaleri({ ...newGaleri, foto: url }))
                    }
                  />
                </label>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Isi Testimoni</label>
                <textarea
                  rows="3"
                  value={newGaleri.testimoni}
                  onChange={(e) => setNewGaleri({ ...newGaleri, testimoni: e.target.value })}
                  placeholder="Contoh: Tanaman segar, pengiriman cepat..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Tampilkan di Galeri
              </button>
            </form>

            <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 overflow-hidden">
              <div className="p-5 border-b border-stone-100">
                <h2 className="font-bold text-stone-900">Daftar Galeri & Testimoni ({galeriList.length})</h2>
              </div>
              <div className="divide-y divide-stone-100">
                {galeriList.map((g) => (
                  <div key={g.id} className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={g.foto} alt={g.judul} className="w-16 h-12 rounded-lg object-cover border border-stone-200 shrink-0" />
                      <div>
                        <p className="font-semibold text-stone-900 text-sm">{g.judul}</p>
                        <p className="text-xs text-stone-500">{g.nama} • {g.kota}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteGaleri(g.id)}
                      className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                      title="Hapus galeri"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Konten Tab: Klien & Mitra */}
        {activeTab === 'klien' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleAddKlien} className="lg:col-span-4 bg-white p-6 rounded-2xl border border-stone-200 space-y-4 h-fit">
              <h2 className="font-bold text-lg text-stone-900">Tambah Klien / Mitra</h2>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Nama Klien / Usaha</label>
                <input
                  type="text"
                  value={newKlien.nama}
                  onChange={(e) => setNewKlien({ ...newKlien, nama: e.target.value })}
                  placeholder="Contoh: Hotel Mawar Indah"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Jenis Kerja Sama</label>
                <input
                  type="text"
                  value={newKlien.keterangan}
                  onChange={(e) => setNewKlien({ ...newKlien, keterangan: e.target.value })}
                  placeholder="Contoh: Dekorasi Taman"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Tambah Klien
              </button>
            </form>

            <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 overflow-hidden">
              <div className="p-5 border-b border-stone-100">
                <h2 className="font-bold text-stone-900">Daftar Klien & Mitra ({klienList.length})</h2>
              </div>
              <div className="divide-y divide-stone-100">
                {klienList.map((klien) => (
                  <div key={klien.id} className="p-4 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-stone-900 text-sm">{klien.nama}</p>
                      <p className="text-xs text-stone-500">{klien.keterangan}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteKlien(klien.id)}
                      className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                      title="Hapus klien"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Konten Tab: Pembeli & Kota Tujuan */}
        {activeTab === 'pesanan' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleAddPesanan} className="lg:col-span-4 bg-white p-6 rounded-2xl border border-stone-200 space-y-4 h-fit">
              <h2 className="font-bold text-lg text-stone-900">Catat Pesanan Baru</h2>
              <p className="text-xs text-stone-500">
                Kota yang dicatat di sini akan otomatis muncul di bagian <strong>Daerah & Kota Pembeli</strong> pada halaman utama.
              </p>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Nama Pembeli</label>
                <input
                  type="text"
                  value={newPesanan.pembeli}
                  onChange={(e) => setNewPesanan({ ...newPesanan, pembeli: e.target.value })}
                  placeholder="Contoh: Pak Anton"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Kota Tujuan</label>
                <input
                  type="text"
                  value={newPesanan.kota}
                  onChange={(e) => setNewPesanan({ ...newPesanan, kota: e.target.value })}
                  placeholder="Contoh: Makassar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Kelompok Wilayah</label>
                <select
                  value={newPesanan.wilayah}
                  onChange={(e) => setNewPesanan({ ...newPesanan, wilayah: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white outline-none"
                >
                  <option value="Jabodetabek">Jabodetabek</option>
                  <option value="Jawa Barat & Tengah">Jawa Barat & Tengah</option>
                  <option value="Jawa Timur & Luar Jawa">Jawa Timur & Luar Jawa</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Tanaman yang Dipesan</label>
                <select
                  value={newPesanan.tanaman}
                  onChange={(e) => setNewPesanan({ ...newPesanan, tanaman: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white outline-none"
                >
                  {tanamanList.map((t) => (
                    <option key={t.id} value={t.nama}>{t.nama}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full inline-flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Simpan Pesanan
              </button>
            </form>

            <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 overflow-hidden">
              <div className="p-5 border-b border-stone-100">
                <h2 className="font-bold text-stone-900">Riwayat Pembeli & Pengiriman ({pesananList.length})</h2>
              </div>
              <div className="divide-y divide-stone-100">
                {pesananList.map((p) => (
                  <div key={p.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-stone-900 text-sm">
                        {p.pembeli} <span className="text-stone-400 font-normal">• {p.kota}</span>
                      </p>
                      <p className="text-xs text-stone-500">
                        {p.tanaman} — <span className="text-emerald-700 font-medium">{p.wilayah}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeletePesanan(p.id)}
                      className="p-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition self-end sm:self-center cursor-pointer"
                      title="Hapus pesanan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}