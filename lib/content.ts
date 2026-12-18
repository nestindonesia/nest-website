/**
 * Landing page content, taken from "NEST Indonesia — Profil & DNA Book 2026".
 * Photos are Unsplash placeholders; replace them with NEST field photography.
 */

import {
  AudioWave01Icon,
  PinLocation01Icon,
  BadgeIcon,
  Coffee02Icon,
  Coins01Icon,
  HatIcon,
  IdIcon,
  Image01Icon,
  BookOpen01Icon,
  ShoppingBag01Icon,
  StickerIcon,
  TShirtIcon,
  Analytics01Icon,
  Award01Icon,
  BalanceScaleIcon,
  BinocularsIcon,
  BirdIcon,
  Book02Icon,
  Briefcase01Icon,
  Bug01Icon,
  Camera01Icon,
  ChartLineData01Icon,
  CheckmarkBadge01Icon,
  FileValidationIcon,
  HandshakeIcon,
  Idea01Icon,
  Leaf01Icon,
  MapsLocation01Icon,
  MicroscopeIcon,
  Mortarboard01Icon,
  PawPrintIcon,
  Plant02Icon,
  Recycle01Icon,
  Refresh01Icon,
  Rocket01Icon,
  Search01Icon,
  Shield01Icon,
  ShieldCheckIcon,
  SproutIcon,
  Target02Icon,
  TranslateIcon,
  TurtleIcon,
  UserGroupIcon,
  UserMultipleIcon,
  Facebook01Icon,
  InstagramIcon,
  ThreadsIcon,
  TiktokIcon,
} from "@hugeicons/core-free-icons";
import {
  CameraTrapIcon,
  SatelliteTagIcon,
} from "@/lib/icons/conservation-icons";
import {
  HornbillIcon,
  MigratoryShorebirdIcon,
  StorkIcon,
} from "@/lib/icons/bird-icons";

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const navItems = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Bidang Kerja", href: "/#bidang-kerja" },
  { label: "Program", href: "/program" },
  { label: "Produk", href: "/produk" },
  { label: "Cara Kerja", href: "/#cara-kerja" },
  { label: "Nilai", href: "/#nilai" },
] as const;

export const hero = {
  eyebrow: "Beyond Conservation",
  title: "Menjembatani sains dan konservasi.",
  description:
    "NEST Indonesia menghubungkan riset biodiversitas, teknologi lapangan, dan kemitraan agar data dapat digunakan untuk melindungi spesies, mengelola habitat, dan merancang program yang bisa diterapkan di lapangan.",
  // Photos © cipto.deha. The first shows on load; the second fades in on scroll.
  images: [
    {
      src: "/photos/hero-kukang.webp",
      alt: "Kukang bergelantungan di dahan pohon pada malam hari",
      position: "object-[45%_center]",
    },
    {
      src: "/photos/hero-kuntul.webp",
      alt: "Kuntul besar berdiri di tepi perairan saat senja",
      position: "object-[15%_center] lg:object-left",
    },
  ],
  pillars: ["Biodiversity", "Science", "Technology", "Collaboration"],
};

export const highlights = [
  {
    icon: Leaf01Icon,
    value: "5",
    label: "Kategori program",
    detail: "Burung, mamalia, insekta, herpetofauna, dan tumbuhan",
  },
  {
    icon: BirdIcon,
    value: "7",
    label: "Spesies fokus",
    detail: "Titik awal riset dan tindakan konservasi",
  },
  {
    icon: Briefcase01Icon,
    value: "5",
    label: "Bidang kerja",
    detail: "Dari riset hingga ekonomi sirkular",
  },
  {
    icon: Award01Icon,
    value: "8",
    label: "Nilai organisasi",
    detail: "Dasar setiap keputusan dan kemitraan",
  },
];

export const about = {
  title: "Tentang NEST",
  paragraphs: [
    "NEST Indonesia adalah inisiatif konservasi dan lingkungan yang berakar di Indonesia. Kami menghubungkan riset biodiversitas, teknologi lapangan, dan kemitraan agar data dapat digunakan untuk melindungi spesies, mengelola habitat, dan merancang program yang bisa diterapkan di lapangan.",
    "Kami bekerja bersama peneliti, praktisi, masyarakat, pemerintah, perguruan tinggi, organisasi masyarakat sipil, dan dunia usaha. Kami membawa kebutuhan pengelola dan masyarakat ke dalam rancangan riset sejak awal, lalu menerjemahkan temuan menjadi pilihan tindakan yang dapat mereka gunakan.",
  ],
  purpose:
    "Menjembatani sains dan konservasi agar pengetahuan tentang biodiversitas menghasilkan keputusan yang lebih baik, tindakan konservasi, dan manfaat jangka panjang.",
  vision:
    "Menjadi organisasi konservasi dan lingkungan yang kredibel, inovatif, dan berkelanjutan dalam mengembangkan pengetahuan, teknologi, kapasitas, dan solusi berbasis bukti untuk melindungi keanekaragaman hayati dan mendukung pengelolaan lingkungan di Indonesia.",
  // Photo © cipto.deha; the egret stands on the left of the frame.
  image: "/photos/hero-kuntul.webp",
  imageAlt: "Kuntul besar berbulu putih berdiri di tepi perairan saat senja",
  imagePosition: "22% center",
};

export const missions = [
  {
    icon: Search01Icon,
    title: "Memahami biodiversitas",
    description:
      "Melakukan riset, survei, dan pemantauan serta mengelola data agar dapat diperiksa dan digunakan kembali.",
  },
  {
    icon: Shield01Icon,
    title: "Melindungi spesies dan habitat",
    description:
      "Menggunakan bukti untuk menilai ancaman, menetapkan prioritas, dan mendukung perlindungan serta pemulihan ekosistem.",
  },
  {
    icon: Idea01Icon,
    title: "Mengembangkan solusi yang dapat diterapkan",
    description:
      "Mengembangkan teknologi tepat guna, strategi, rencana pengelolaan, rekomendasi kebijakan, serta pendekatan ekonomi sirkular sesuai kebutuhan.",
  },
  {
    icon: UserGroupIcon,
    title: "Memperkuat kapasitas dan kemitraan",
    description:
      "Mengembangkan pelatihan, pendidikan, dan komunikasi lingkungan serta merancang kerja sama yang memberi manfaat bagi pihak yang terlibat.",
  },
];

export const workAreas = [
  {
    title: "Riset dan pemantauan biodiversitas",
    description:
      "Inventarisasi spesies, survei populasi, pemantauan habitat, dan pengelolaan data.",
    icon: MicroscopeIcon,
    image: unsplash("1441974231531-c6227db76b6e", 900),
  },
  {
    title: "Konservasi dan perencanaan",
    description:
      "Kajian ancaman, strategi konservasi, rencana pengelolaan habitat, dan rekomendasi teknis.",
    icon: MapsLocation01Icon,
    image: unsplash("1527489377706-5bf97e608852", 900),
  },
  {
    title: "Teknologi konservasi",
    href: "/bidang-kerja/teknologi-konservasi",
    description:
      "Teknologi lapangan untuk memantau satwa dan habitatnya, didukung pencatatan data digital, analisis berbasis aplikasi, serta peta dan dasbor untuk keputusan konservasi.",
    icon: Camera01Icon,
    image: unsplash("1611095973763-414019e72400", 900),
    parts: [
      {
        name: "Bioakustik",
        description: "Merekam dan menganalisis suara satwa.",
        details:
          "Pemantauan akustik pasif dengan perekam suara di lapangan. Rekaman dianalisis untuk mengenali spesies dari suaranya, memperkirakan aktivitasnya, dan memantau perubahan dari waktu ke waktu tanpa harus selalu ada pengamat di lokasi.",
        icon: AudioWave01Icon,
      },
      {
        name: "Kamera jebak (camera trap)",
        description: "Merekam keberadaan dan perilaku satwa.",
        details:
          "Kamera yang terpicu oleh gerakan atau panas tubuh merekam satwa secara otomatis, siang dan malam, tanpa mengganggu habitat. Datanya dipakai untuk mencatat keberadaan spesies, pola aktivitas, dan perkiraan populasi.",
        icon: CameraTrapIcon,
      },
      {
        name: "GPS tracking",
        description: "Melacak pergerakan dan wilayah jelajah.",
        details:
          "Perangkat GPS yang dipasang pada satwa mencatat posisinya secara berkala. Dari titik-titik itu terlihat wilayah jelajah, habitat yang paling sering dipakai, dan lokasi yang perlu dilindungi.",
        icon: PinLocation01Icon,
      },
      {
        name: "Satellite tracking",
        description: "Memantau jalur migrasi jarak jauh.",
        details:
          "Pemancar yang terhubung ke satelit memantau pergerakan jarak jauh, termasuk jalur migrasi lintas negara. Data ini membantu mengenali lokasi singgah penting di sepanjang jalur terbang dan kerja sama yang dibutuhkan untuk melindunginya.",
        icon: SatelliteTagIcon,
      },
    ],
  },
  {
    title: "Pendidikan dan penguatan kapasitas",
    description:
      "Pelatihan metode survei, pendampingan tim lokal, serta komunikasi dan publikasi lingkungan.",
    icon: Mortarboard01Icon,
    image: unsplash("1523240795612-9a054b0db644", 900),
  },
  {
    title: "Ekonomi sirkular",
    description:
      "Pengembangan produk sirkular, edukasi pengelolaan sampah, dan pendampingan.",
    icon: Recycle01Icon,
    image: unsplash("1532996122724-e3c354a0b15b", 900),
  },
];

export const programs = {
  intro:
    "Program NEST dikelompokkan dalam lima kategori — burung, mamalia, insekta, herpetofauna, dan tumbuhan — dengan riset dan konservasi sebagai benang merahnya.",
  // Burung & Mamalia: from the DNA Book. The other three descriptions are drafts
  // pending confirmation from the NEST team.
  items: [
    {
      slug: "burung",
      category: "Burung",
      icon: BirdIcon,
      title: "Bird Research & Conservation",
      description:
        "Riset dan konservasi burung pantai migran, burung air, serta burung hutan dan teresterial.",
      tags: [
        "Nordmann’s Greenshank",
        "Far Eastern Curlew",
        "Bangau bluwok",
        "Mentok rimba",
      ],
      subprograms: [
        {
          slug: "migratory-shorebird",
          name: "Migratory Shorebird Research & Conservation",
          description: "Riset dan konservasi burung pantai migran.",
          species: ["Nordmann’s Greenshank", "Far Eastern Curlew"],
          example:
            "Pemantauan Nordmann’s Greenshank dan Far Eastern Curlew dapat membantu NEST mengidentifikasi lokasi mencari makan saat surut dan lokasi beristirahat saat pasang. Temuan itu dapat memandu prioritas perlindungan habitat dan pengurangan gangguan di lokasi yang juga digunakan burung pantai lain.",
          image: unsplash("1507525428034-b723cf961d3e", 1600),
          imageAlt: "Pesisir saat matahari terbit",
          icon: MigratoryShorebirdIcon,
        },
        {
          slug: "waterbird-key-species",
          name: "Waterbird Key Species Research & Conservation",
          description: "Riset dan konservasi spesies kunci burung air.",
          species: ["Bangau bluwok", "Mentok rimba"],
          image: unsplash("1559128010-7c1ad6e1b6a5", 1600),
          imageAlt: "Pulau hijau di tengah perairan",
          icon: StorkIcon,
        },
        {
          slug: "forest-terrestrial-bird",
          name: "Forest & Terrestrial Bird Research & Conservation",
          description:
            "Riset dan konservasi burung hutan dan teresterial, termasuk raptor, rangkong, dan burung berkicau yang tertekan oleh hilangnya habitat dan perdagangan.",
          // Recommended focus species for Java; confirm with the NEST team.
          species: ["Elang jawa", "Julang emas", "Merak hijau"],
          example:
            "Survei titik hitung, rekaman bioakustik, dan kamera jebak dapat membantu NEST memetakan sebaran elang jawa, julang emas, dan merak hijau di hutan. Data itu dapat menunjukkan kawasan yang perlu dilindungi serta tekanan dari perburuan dan perdagangan burung.",
          image: unsplash("1448375240586-882707db888b", 1600),
          imageAlt: "Hutan tropis lebat",
          icon: HornbillIcon,
        },
      ],
      // Photos © cipto.deha. imagePosition keeps the animal in frame when cropped.
      image: "/photos/burung-bubut-besar.jpg",
      imageAlt:
        "Bubut besar bermata merah dengan sayap cokelat berjalan di atas tembok",
      imagePosition: "45% 50%",
      // Wide, short page banners crop top and bottom, so they need a higher focus.
      bannerImagePosition: "15% 45%",
    },
    {
      slug: "mamalia",
      category: "Mamalia",
      icon: PawPrintIcon,
      title: "Mammal Key Species Research & Conservation",
      description: "Riset dan konservasi spesies kunci mamalia.",
      tags: [
        "Lutung jawa",
        "Kukang jawa",
        "Berang-berang cakar kecil (Asian small-clawed otter)",
      ],
      subprograms: [
        {
          slug: "mammal-key-species",
          name: "Mammal Key Species Research & Conservation",
          description: "Riset dan konservasi spesies kunci mamalia.",
          species: [
            "Lutung jawa",
            "Kukang jawa",
            "Berang-berang cakar kecil (Asian small-clawed otter)",
          ],
          image: "/photos/program-mamalia.jpg",
          imageAlt:
            "Induk lutung mendekap anaknya yang berbulu jingga di dahan",
          imagePosition: "66% 38%",
        },
      ],
      image: "/photos/program-mamalia.jpg",
      imageAlt: "Induk lutung mendekap anaknya yang berbulu jingga di dahan",
      imagePosition: "66% 45%",
      bannerImagePosition: "66% 38%",
    },
    {
      slug: "insekta",
      category: "Insekta",
      icon: Bug01Icon,
      title: "Insect Research & Conservation",
      description:
        "Survei dan pemantauan serangga sebagai bagian dari kesehatan ekosistem.",
      tags: ["Inventarisasi", "Pemantauan habitat"],
      image: "/photos/program-insekta.jpg",
      imageAlt: "Sepasang ngengat bergaris jingga-hitam di atas daun",
      imagePosition: "15% 50%",
      bannerImagePosition: "40% 55%",
    },
    {
      slug: "herpetofauna",
      category: "Herpetofauna",
      icon: TurtleIcon,
      title: "Herpetofauna Research & Conservation",
      description:
        "Inventarisasi dan pemantauan amfibi dan reptil beserta habitatnya.",
      tags: ["Amfibi", "Reptil"],
      image: "/photos/program-herpetofauna.jpg",
      imageAlt: "Kepala ular pucuk hijau berhidung lancip berlatar gelap",
      imagePosition: "52% 55%",
    },
    {
      slug: "tumbuhan",
      category: "Tumbuhan",
      icon: Plant02Icon,
      title: "Plant Research & Conservation",
      description:
        "Kajian vegetasi dan tumbuhan untuk mendukung pengelolaan dan pemulihan habitat.",
      tags: ["Vegetasi", "Pemulihan habitat"],
      image: unsplash("1470058869958-2a77ade41c02", 1200),
      imageAlt: "Dedaunan hutan tropis",
      imagePosition: "50% 50%",
    },
  ],
  focusTitle: "Peran spesies fokus",
  focus: [
    "Spesies fokus menjadi titik awal untuk menentukan pertanyaan riset, lokasi dan waktu survei, serta data yang perlu dikumpulkan. Hasil pemantauan membantu NEST mengenali habitat penting dan ancaman, memilih tindakan konservasi, lalu mengukur hasilnya. Cakupan setiap program tetap terbuka untuk spesies lain yang relevan.",
    "Sebagai contoh, pemantauan Nordmann’s Greenshank dan Far Eastern Curlew dapat membantu NEST mengidentifikasi lokasi mencari makan saat surut dan lokasi beristirahat saat pasang — temuan yang memandu prioritas perlindungan habitat dan pengurangan gangguan.",
  ],
};

export const programPage = {
  title: "Program NEST",
  description:
    "Lima kategori program yang menghubungkan riset lapangan, teknologi, dan kemitraan untuk melindungi spesies dan habitat di Indonesia.",
  image: unsplash("1507525428034-b723cf961d3e", 2400),
  imageAlt: "Pesisir saat matahari terbit",
  approachTitle: "Bagaimana program dijalankan",
  approachDescription:
    "Setiap program mengikuti alur kerja NEST — dari pertanyaan lapangan hingga hasil yang dipantau bersama mitra.",
};

export const approach = {
  title: "Beyond Conservation",
  description:
    "Konservasi membutuhkan data yang bisa dipakai, orang yang mampu melanjutkan pekerjaan, dan kemitraan yang memberi manfaat nyata. Beyond Conservation merangkum apa yang ingin NEST bangun melalui proyeknya, mulai dari keputusan pengelolaan yang lebih baik hingga kapasitas dan sistem pemantauan yang dapat digunakan setelah proyek selesai.",
  image: unsplash("1470071459604-3b5ec3a7fe05", 1600),
  steps: [
    {
      icon: BinocularsIcon,
      title: "Pahami",
      description:
        "Mulai dari pertanyaan lapangan dan kumpulkan bukti yang dapat diperiksa.",
    },
    {
      icon: TranslateIcon,
      title: "Terjemahkan",
      description:
        "Sesuaikan bahasa dan format dengan kebutuhan warga, pelajar, atau pengelola kawasan. Jelaskan arti temuan, ketidakpastian, dan batas kesimpulannya.",
    },
    {
      icon: Rocket01Icon,
      title: "Terapkan",
      description:
        "Pilih tindakan bersama mitra dan warga, lalu jalankan di lapangan.",
    },
    {
      icon: ChartLineData01Icon,
      title: "Evaluasi",
      description:
        "Sepakati cara memantau hasil dan sesuaikan ketika kondisi berubah.",
    },
  ],
  traits: [
    {
      icon: FileValidationIcon,
      title: "Evidence",
      description:
        "Mulai dari pertanyaan lapangan. Catat metode, sumber data, dan batas kesimpulan.",
    },
    {
      icon: Target02Icon,
      title: "Action",
      description:
        "Terjemahkan temuan menjadi pilihan tindakan, lalu tentukan siapa yang bisa menjalankannya dan bagaimana hasilnya dipantau.",
    },
    {
      icon: HandshakeIcon,
      title: "Collaboration",
      description:
        "Sepakati peran, keputusan, dan manfaat sejak awal. Jika program bergantung pada waktu dan keahlian masyarakat, rencanakan kompensasi atau peluang pendapatan yang realistis.",
    },
    {
      icon: Refresh01Icon,
      title: "Adaptation",
      description:
        "Tinjau hasil pemantauan bersama mitra dan sesuaikan metode atau tindakan ketika bukti dan kondisi berubah.",
    },
    {
      icon: SproutIcon,
      title: "Legacy",
      description:
        "Rencanakan siapa yang akan memegang data, keterampilan, dan tanggung jawab setelah pendanaan berakhir.",
    },
  ],
  example:
    "Misalnya, temuan pemantauan burung pantai dapat membantu pengelola menentukan lokasi yang perlu diprioritaskan, memilih tindakan bersama warga, dan menyepakati cara memantau hasilnya.",
};

export const values = {
  items: [
    {
      icon: CheckmarkBadge01Icon,
      title: "Integritas",
      description:
        "Laporkan temuan secara jujur dan ungkapkan konflik kepentingan.",
    },
    {
      icon: Analytics01Icon,
      title: "Berbasis bukti",
      description:
        "Dasarkan keputusan pada data, literatur, dan kondisi lapangan.",
    },
    {
      icon: Briefcase01Icon,
      title: "Profesionalisme",
      description: "Tetapkan tanggung jawab dan standar mutu yang jelas.",
    },
    {
      icon: HandshakeIcon,
      title: "Kolaborasi",
      description:
        "Libatkan mitra dalam perancangan program dan akui kontribusi mereka.",
    },
    {
      icon: BalanceScaleIcon,
      title: "Independensi",
      description:
        "Jaga penilaian ilmiah dan keputusan program dari tekanan kepentingan.",
    },
    {
      icon: Leaf01Icon,
      title: "Keberlanjutan",
      description:
        "Pertimbangkan kelayakan ekologis, sosial, kelembagaan, dan finansial.",
    },
    {
      icon: Idea01Icon,
      title: "Inovasi",
      description:
        "Uji metode dan teknologi sesuai kebutuhan lapangan dan kemampuan pengguna.",
    },
    {
      icon: UserMultipleIcon,
      title: "Inklusivitas",
      description:
        "Libatkan orang dengan keahlian, pengalaman, dan perspektif yang relevan.",
    },
  ],
  accessibleScience: {
    icon: Book02Icon,
    title: "Sains yang dapat diakses",
    description:
      "Sampaikan temuan sains dan konservasi dengan bahasa yang mudah dipahami. Beri contoh yang dekat dengan kehidupan pembaca agar mereka bisa menggunakan temuan itu dan ikut menyumbangkan pengetahuan.",
  },
};

export const brandCharacter = {
  words: [
    {
      icon: ShieldCheckIcon,
      title: "Trust",
      description: "Kepercayaan tumbuh dari pekerjaan yang dapat diperiksa.",
    },
    {
      icon: BalanceScaleIcon,
      title: "Balance",
      description:
        "Keseimbangan tercermin dalam pertimbangan atas kebutuhan ekologis dan sosial.",
    },
    {
      icon: SproutIcon,
      title: "Hope",
      description:
        "Harapan tumbuh ketika orang melihat tindakan yang bisa mereka jalankan.",
    },
  ],
  description:
    "Kredibilitas NEST dibangun lewat standar kerja, dokumentasi, pembagian peran, dan pembelajaran tim.",
};

// Produk: merchandise and other goods; sales profits fund NEST research at
// important sites. Item names below are placeholders until the NEST team
// confirms the real catalogue, prices and photos.
export const products = {
  title: "Produk NEST",
  intro:
    "Merchandise dan produk NEST Indonesia. Keuntungan dari setiap penjualan digunakan untuk mendanai program riset NEST di situs-situs penting.",
  image: unsplash("1441974231531-c6227db76b6e", 2400),
  imageAlt: "Hutan dengan cahaya matahari",
  impact: {
    title: "Setiap pembelian mendukung riset",
    description:
      "Keuntungan penjualan produk dialokasikan untuk kerja lapangan NEST — survei, pemantauan, dan perlindungan habitat di situs-situs penting bagi spesies fokus.",
    steps: [
      {
        icon: ShoppingBag01Icon,
        title: "Anda membeli produk",
        description: "Pilih merchandise atau produk NEST lainnya.",
      },
      {
        icon: Coins01Icon,
        title: "Keuntungan dialokasikan",
        description: "Keuntungan penjualan disalurkan ke dana program riset.",
      },
      {
        icon: MapsLocation01Icon,
        title: "Riset di situs penting",
        description:
          "Mendanai survei dan pemantauan di lokasi penting bagi spesies fokus.",
      },
    ],
  },
  categories: [
    {
      slug: "merchandise",
      name: "Merchandise",
      icon: TShirtIcon,
      description: "Pakaian dan aksesori NEST untuk dipakai sehari-hari.",
    },
    {
      slug: "cetak-edukasi",
      name: "Cetak & Edukasi",
      icon: BookOpen01Icon,
      description:
        "Poster, kartu identifikasi, dan materi cetak tentang spesies fokus.",
    },
    {
      slug: "produk-sirkular",
      name: "Produk Sirkular",
      icon: Recycle01Icon,
      description:
        "Produk dari bahan daur ulang yang dikembangkan NEST Circular Studio.",
    },
  ],
  items: [
    {
      name: "Kaos NEST",
      category: "merchandise",
      icon: TShirtIcon,
      description: "Kaos katun dengan logo NEST Indonesia.",
    },
    {
      name: "Topi NEST",
      category: "merchandise",
      icon: HatIcon,
      description: "Topi lapangan dengan bordir logo NEST.",
    },
    {
      name: "Tote bag NEST",
      category: "merchandise",
      icon: ShoppingBag01Icon,
      description: "Tas kanvas untuk aktivitas harian.",
    },
    {
      name: "Tumbler NEST",
      category: "merchandise",
      icon: Coffee02Icon,
      description: "Tumbler isi ulang untuk mengurangi sampah plastik.",
    },
    {
      name: "Stiker spesies fokus",
      category: "merchandise",
      icon: StickerIcon,
      description: "Set stiker ilustrasi spesies fokus NEST.",
    },
    {
      name: "Enamel pin",
      category: "merchandise",
      icon: BadgeIcon,
      description: "Pin enamel bergambar spesies fokus dan logo NEST.",
    },
    {
      name: "Poster burung pantai migran",
      category: "cetak-edukasi",
      icon: Image01Icon,
      description:
        "Poster ilustrasi Nordmann’s Greenshank dan Far Eastern Curlew.",
    },
    {
      name: "Kartu identifikasi spesies",
      category: "cetak-edukasi",
      icon: IdIcon,
      description: "Kartu saku untuk mengenali spesies di lapangan.",
    },
    {
      name: "Produk daur ulang",
      category: "produk-sirkular",
      icon: Recycle01Icon,
      description: "Produk karya NEST Circular Studio dari bahan daur ulang.",
    },
  ],
  order: {
    title: "Cara memesan",
    subject: "Pemesanan Produk NEST",
    // Filled into the email body; buyers complete the blanks before sending.
    template: [
      "Halo NEST Indonesia,",
      "",
      "Saya ingin memesan produk NEST dengan rincian berikut.",
      "",
      "DATA PEMESAN",
      "Nama lengkap: ",
      "Nomor WhatsApp/HP: ",
      "Email: ",
      "Instansi/organisasi (opsional): ",
      "",
      "PESANAN",
      "1. Nama produk: ",
      "   Ukuran/varian: ",
      "   Jumlah: ",
      "2. Nama produk: ",
      "   Ukuran/varian: ",
      "   Jumlah: ",
      "",
      "PENGIRIMAN",
      "Alamat lengkap: ",
      "Kota/kabupaten: ",
      "Provinsi dan kode pos: ",
      "Dibutuhkan paling lambat (opsional): ",
      "",
      "Catatan tambahan: ",
      "",
      "Terima kasih.",
    ].join("\n"),
    description:
      "Pesan lewat email. Format pemesanan terisi otomatis; lengkapi, lalu kirim. Tim NEST akan membalas dengan total dan cara pembayaran.",
  },
};

export const partners = [
  "Peneliti",
  "Praktisi",
  "Masyarakat",
  "Pemerintah",
  "Perguruan tinggi",
  "Organisasi masyarakat sipil",
  "Dunia usaha",
];

// Official contact details, from NEST's "Ikuti & hubungi kami" card.
export const contact = {
  email: "nestsociety.indonesia@gmail.com",
  whatsapp: { display: "+62 811-3690-996", number: "628113690996" },
  location: "Indonesia",
  socials: [
    {
      label: "Instagram",
      handle: "nest.society.id",
      href: "https://www.instagram.com/nest.society.id/",
      icon: InstagramIcon,
    },
    {
      label: "Threads",
      handle: "nest.society.id",
      href: "https://www.threads.net/@nest.society.id",
      icon: ThreadsIcon,
    },
    {
      label: "TikTok",
      handle: "nest.society.id",
      href: "https://www.tiktok.com/@nest.society.id",
      icon: TiktokIcon,
    },
    {
      label: "Facebook",
      handle: "Nest Indonesia",
      href: "https://www.facebook.com/share/1R8kzEPFxu/",
      icon: Facebook01Icon,
    },
  ],
};

/** A WhatsApp chat link to NEST with a ready opening message. */
export function whatsapp(message: string) {
  return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** A mailto: link to NEST's email with a ready subject line. */
export function mailto(subject: string, body?: string) {
  const query = `subject=${encodeURIComponent(subject)}`;
  const withBody = body
    ? `${query}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`
    : query;
  return `mailto:${contact.email}?${withBody}`;
}

export const cta = {
  title: "Mari bekerja bersama untuk biodiversitas Indonesia.",
  description:
    "Kami merancang kerja sama yang memberi manfaat bagi semua pihak — dari riset dan pemantauan hingga pelatihan dan teknologi lapangan.",
  image: unsplash("1497250681960-ef046c08a56e", 2000),
  subject: "Kerja sama dengan NEST Indonesia",
  // Partnership inquiry filled into the email body.
  template: [
    "Halo NEST Indonesia,",
    "",
    "Kami tertarik menjajaki kerja sama dengan NEST Indonesia.",
    "",
    "PROFIL",
    "Nama: ",
    "Lembaga/organisasi: ",
    "Jabatan: ",
    "Nomor WhatsApp/HP: ",
    "",
    "BENTUK KERJA SAMA (pilih satu atau lebih)",
    "[ ] Riset dan pemantauan satwa",
    "[ ] Program konservasi dan pendampingan masyarakat",
    "[ ] Pelatihan dan peningkatan kapasitas",
    "[ ] Teknologi konservasi (bioakustik, kamera jebak, GPS/satellite tracking)",
    "[ ] Dukungan pendanaan atau CSR",
    "[ ] Lainnya: ",
    "",
    "GAMBARAN KEGIATAN",
    "Lokasi: ",
    "Spesies atau habitat fokus (jika ada): ",
    "Perkiraan waktu: ",
    "Tujuan yang ingin dicapai: ",
    "",
    "Catatan tambahan: ",
    "",
    "Kami menunggu kabar untuk diskusi lebih lanjut. Terima kasih.",
  ].join("\n"),
};
// "Bidang kerja" detail page for Teknologi konservasi. Copy is a draft pending
// confirmation from the NEST team.
export const technologyPage = {
  title: "Teknologi konservasi",
  description:
    "Teknologi lapangan untuk memantau satwa dan habitatnya: suara, gambar, dan pergerakan.",
  image: unsplash("1611095973763-414019e72400", 2000),
  imageAlt: "Perangkat teknologi pemantauan di lapangan",
  support: [
    {
      title: "Pencatatan data digital",
      description:
        "Data lapangan dicatat langsung secara digital agar rapi, seragam, dan mudah diperiksa.",
    },
    {
      title: "Analisis berbasis aplikasi",
      description:
        "Rekaman suara, foto, dan titik lokasi diolah dengan perangkat lunak analisis.",
    },
    {
      title: "Peta dan dasbor",
      description:
        "Hasil ditampilkan dalam peta dan dasbor yang mudah dipakai untuk keputusan konservasi.",
    },
  ],
};
