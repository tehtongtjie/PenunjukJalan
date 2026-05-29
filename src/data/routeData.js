export const routeData = {
  1: {
    title: "Poin 1: Gerbang Registrasi (Dusun Desa Sukadana)",
    elevation: "150 mdpl", // Menyesuaikan ketinggian riil perbukitan Pujut
    eta: "Menuju Pos 1: ± 30 Menit",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    description: "Sebelum memulai tracking, pastikan Anda sudah melakukan registrasi di pos pemuda/Pokdarwis, mengecek logistik, dan menyiapkan kantong sampah. Jalur awal berupa medan landai melewati batas perkebunan lahan kering warga.",
    waterSource: "Tersedia di fasilitas sanitasi area registrasi dusun.",
    biodiversity: [
      {
        name: "Perkebunan Jagung & Tanaman Khas Lahan Kering",
        type: "Flora",
        image: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Burung Kecial Kuning (Kacamata Lombok)",
        type: "Fauna",
        image: "http://googleusercontent.com/image_collection/image_retrieval/15048854283992913695_0"
      }
    ],
    checklist: [
      "Simaksi / Tiket Registrasi Pokdarwis divalidasi",
      "Air minum terisi penuh (minimal 1.5 Liter per orang)",
      "Kantong sampah (Trash Bag) disiapkan mandiri"
    ],
    tips: "Gunakan topi pelindung matahari dan sunscreen karena karakteristik cuaca perbukitan Pujut cenderung terik.",
    mapsLink: "https://maps.google.com",
    coordinates: { latitude: -8.8412, longitude: 116.2915 }, // Disesuaikan mendekati koordinat area Sukadana, Pujut
    difficulty: "Mudah",
    riskAlert: "Waspada sepeda motor logistik warga yang sesekali melintasi batas jalur kebun.",
    isCampSite: false,
    signalStrength: "Kuat (Semua Operator)"
  },
  2: {
    title: "Poin 2: Pos 1 (Lembah Antara Perbukitan)",
    elevation: "280 mdpl",
    eta: "Menuju Pos 2: ± 40 Menit",
    image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
    description: "Selamat tiba di Pos 1. Titik ini merupakan area vegetasi semak alami yang mulai rapat. Struktur tanah berupa batuan kapur perbukitan khas wilayah Lombok Tengah bagian selatan.",
    waterSource: "Tidak ada mata air (andalkan pasokan dari gerbang pendaftaran).",
    biodiversity: [
      {
        name: "Pohon Ketepeng & Semak Perbukitan",
        type: "Flora",
        image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Monyet Ekor Panjang (Satwa Liar Bukit)",
        type: "Fauna",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80"
      }
    ],
    checklist: [
      "Cek kondisi fisik tim (waspada kelelahan akibat cuaca terik)",
      "Pastikan kantong sampah terikat rapat di carrier/tas"
    ],
    tips: "Istirahat secukupnya di bawah naungan pohon semak agar stamina tidak terkuras oleh panas.",
    mapsLink: "",
    coordinates: { latitude: -8.8450, longitude: 116.2940 },
    difficulty: "Mudah",
    riskAlert: "Simpan makanan manis atau berbau menyengat di dalam tas rapat agar tidak memancing satwa monyet liar.",
    isCampSite: false,
    signalStrength: "Sedang"
  },
  3: {
    title: "Poin 3: Pos 2 (Sunset & Rest Area)",
    elevation: "390 mdpl",
    eta: "Menuju Camp Area: ± 30 Menit",
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80",
    description: "Titik istirahat pertengahan sebelum tanjakan punggungan bukit utama. Dari sini, hamparan embung rakyat Desa Sukadana mulai terlihat di kejauhan.",
    waterSource: "Tidak ada mata air alami (kawasan tadah hujan perbukitan).",
    biodiversity: [
      {
        name: "Tanaman Kusambi & Rumput Gelagah",
        type: "Flora",
        image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Burung Elang Alap-alap Sapi",
        type: "Fauna",
        image: "https://images.unsplash.com/photo-1606567595334-d399a555e094?auto=format&fit=crop&w=400&q=80"
      }
    ],
    checklist: [
      "Periksa logistik air, pastikan sisa air cukup hingga area puncak",
      "Siapkan headlamp di tempat yang mudah dijangkau jika tracking sore hari"
    ],
    tips: "Ambil dokumentasi lanskap embung dari sudut pandang ketinggian pertama di pos ini.",
    mapsLink: "",
    coordinates: { latitude: -8.8495, longitude: 116.2975 },
    difficulty: "Sedang",
    riskAlert: "Jalur setelah pos ini mulai menanjak curam di atas tanah liat berkerikil. Rawan licin pasca hujan.",
    isCampSite: false,
    signalStrength: "Lemah / Hanya Operator Tertentu"
  },
  4: {
    title: "Poin 4: Pos 3 (Plawangan Bukit / Camp Area)",
    elevation: "480 mdpl",
    eta: "Menuju Puncak Utama: ± 15 Menit (Summit Attack)",
    image: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80",
    description: "Area datar terbuka yang dikelilingi vegetasi perdu, aman dari terpaan angin kencang selatan secara langsung. Tempat terbaik untuk mendirikan tenda sembari menunggu momen matahari terbit.",
    waterSource: "Tidak ada mata air (murni mengandalkan logistik bawaan).",
    biodiversity: [
      {
        name: "Vegetasi Perdu & Rumput Sabana Perbukitan",
        type: "Flora",
        image: "https://images.unsplash.com/photo-1599513364402-999335ef7ed2?auto=format&fit=crop&w=400&q=80"
      }
    ],
    checklist: [
      "Dirikan tenda dengan pasak kokoh anti angin laut",
      "Bawa masuk semua bahan makanan ke dalam tenda demi higienitas",
      "Kumpulkan sampah kelompok di satu titik trash bag khusus"
    ],
    tips: "Sistem pengelolaan sampah di kawasan bukit belum memadai, simpan kantong sampah di dalam atau dekat teras tenda agar tidak diacak-acak hewan malam.",
    mapsLink: "",
    coordinates: { latitude: -8.8520, longitude: 116.3010 },
    difficulty: "Sedang",
    riskAlert: "Topografi di sekitar camp area berbatasan langsung dengan lereng curam, hindari beraktivitas terlalu dekat dengan tepian saat malam hari.",
    isCampSite: true,
    signalStrength: "Lemah / Panggilan Darurat"
  },
  5: {
    title: "Poin 5: Puncak Utama Bukit Kembal Muluq",
    elevation: "520 mdpl",
    eta: "Rute Turun: Harap berhati-hati kembali ke gerbang",
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=800&q=80",
    description: "The Hidden Balcony of Mandalika! Titik tertinggi Bukit Kembal Muluq yang menyajikan pemandangan spektakuler 360 derajat mencakup garis Pantai Selatan Lombok, bentang alam perbukitan murni, hingga kemegahan Pertamina Mandalika International Circuit secara langsung.",
    waterSource: "Tidak ada mata air.",
    biodiversity: [
      {
        name: "Flora Khas Savana Tropis Langka",
        type: "Flora",
        image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Lansekap Panorama Pantai Selatan & Sirkuit Mandalika",
        type: "Fauna", // Dipertahankan tipe properti sesuai struktur komponen visual Anda
        image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=400&q=80"
      }
    ],
    checklist: [
      "Bawa turun kembali seluruh sampah tanpa kecuali (termasuk puntung rokok dan tisu)",
      "Pastikan tidak ada properti camp atau barang pribadi tertinggal di puncak",
      "Utamakan keselamatan saat berswafoto di bebatuan puncak"
    ],
    tips: "Saat berpapasan di jalur menanjak/menurun yang sempit, selalu prioritaskan pendaki atau pengunjung yang sedang berjalan naik.",
    mapsLink: "",
    coordinates: { latitude: -8.8545, longitude: 116.3038 },
    difficulty: "Sedang",
    riskAlert: "Kawasan puncak merupakan batuan terbuka tebing curam. Jaga jarak aman dari bibir jurang saat terjadi embusan angin kencang.",
    isCampSite: false,
    signalStrength: "Sangat Lemah / Hilang"
  }
};