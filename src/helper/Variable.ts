import { ServiceType } from "./ServiceType";

// export const menu: { label: string; path: string }[] = [
//   { label: "Home", path: "/#hero" },
//   { label: "News", path: "/#news" },
//   { label: "Services", path: "/#services" },
//   { label: "About", path: "/#about" },
//   { label: "Location", path: "/#location" },
//   { label: "Contact", path: "/#contact" },
// ];

// Menu dalam bahasa Indonesia
export const menu: { label: string; path: string }[] = [
  { label: "Beranda", path: "/#hero" },
  { label: "Tentang Kami", path: "/#about" },
  { label: "Layanan", path: "/#services" },
  { label: "Berita", path: "/#news" },
  { label: "Kontak Kami", path: "/#contact" },
];

export const services: ServiceType[] = [
  {
    name: "Home Cleaning",
    image:
      "https://res.cloudinary.com/dblibr1t2/image/upload/f_webp,q_80,w_1200/v1738733366/izy-clean-assets/esyppy8q9gqjeb0xmqqp.jpg",
    type: "Indoor",
    description:
      "Layanan lengkap kebersihan hunian, dari lantai hingga kamar mandi, untuk rumah, kos, atau apartemen.",
    detail:
      "Solusi ideal untuk menjaga kebersihan dan kenyamanan rumah, kos, atau apartemen Anda! Kami memahami betapa pentingnya lingkungan yang bersih dan sehat, terutama di dalam ruangan. Oleh karena itu, kami menawarkan layanan pembersihan menyeluruh yang difokuskan pada area indoor, dengan perhatian khusus pada detail dan kualitas.",
    tasks: [
      {
        name: "Menyapu",
        details: [],
      },
      {
        name: "Mengepel",
        details: [],
      },
      {
        name: "Pembersihan debu",
        details: [
          "Pembersihan permukaan benda yang sensitif terhadap air",
          "Pembersihan furniture",
          "Pembersihan kapet",
          "Pembersihan sawang",
          "Pembersihan gorden",
        ],
      },
      {
        name: "Pembersihan Kamar Mandi",
        details: [],
      },
      {
        name: "Pembersihan Kamar dan Tempat Tidur",
        details: [],
      },
    ],
  },
  {
    name: "Office Cleaning",
    image:
      "https://res.cloudinary.com/dblibr1t2/image/upload/f_webp,q_80,w_1200/v1738563750/izy-clean-assets/mhs3m51qisi5pjjraghk.jpg",
    type: "Indoor",
    description:
      "Transformasi kantor menjadi ruang kerja bersih dan nyaman dengan layanan kebersihan profesional.",
    detail:
      "Layanan 'Office Cleaning' kami dirancang untuk menjaga kebersihan dan kenyamanan lingkungan kerja Anda. Dengan fokus pada area indoor, kami menawarkan pembersihan menyeluruh untuk memastikan kantor Anda bersih dan rapi. Tim profesional kami siap membantu menciptakan suasana yang mendukung produktivitas dan kesehatan karyawan.",
    tasks: [
      {
        name: "Menyapu",
        details: [],
      },
      {
        name: "Mengepel",
        details: [],
      },
      {
        name: "Pembersihan debu",
        details: [
          "Meja Kerja",
          "Kaca",
          "Area Bersama/Ruang Kerja",
          "Pembersihan Koridor",
          "Tangga",
          "Langit-langit",
        ],
      },
      {
        name: "Pembersihan Kamar Mandi",
        details: [],
      },
    ],
  },
  {
    name: "Deep Cleaning",
    image:
      "https://res.cloudinary.com/dblibr1t2/image/upload/f_webp,q_80,w_1200/v1738563750/izy-clean-assets/ji0dvsepjcklus2f8xur.jpg",
    type: "Indoor",
    description:
      "Pembersihan menyeluruh dan mendalam untuk rumah kosong, renovasi, pindahan masuk / keluar.",
    detail:
      "Layanan 'Deep Cleaning' kami menawarkan pembersihan menyeluruh dan mendalam untuk rumah kosong, pasca-renovasi, serta saat pindah masuk atau pindah keluar. Kami memahami bahwa pembersihan mendalam diperlukan untuk menghilangkan kotoran yang menempel dan menciptakan lingkungan yang bersih dan sehat. Tim profesional kami siap membantu Anda mendapatkan hasil terbaik.",
    tasks: [
      {
        name: "Menyapu",
        details: [],
      },
      {
        name: "Mengepel",
        details: [],
      },
      {
        name: "Pembersihan Debu",
        details: [],
      },
      {
        name: "Pembersihan Kamar Tidur",
        details: [],
      },
      {
        name: "Pembersihan Kamar Mandi",
        details: [],
      },
      {
        name: "Pembersihan Tangga",
        details: [],
      },
      {
        name: "Pembersihan Langit-langit",
        details: [],
      },
      {
        name: "Pembersihan Dapur",
        details: [],
      },
      {
        name: "Pembersihan Khusus",
        details: ["Karpet", "Ventilasi", "Lemari dan Rak"],
      },
      {
        name: "Penghilang Bau",
        details: [],
      },
      {
        name: "Disinfektan",
        details: [],
      },
    ],
  },
  {
    name: "Maid Service",
    image:
      "https://res.cloudinary.com/dblibr1t2/image/upload/f_webp,q_80,w_1200/v1738563750/izy-clean-assets/rzvjr6texxwadc2yrlam.jpg",
    type: "Indoor",
    description:
      "Solusi all-in-one untuk kebersihan dan perawatan rumah tangga harian.",
    detail:
      "Layanan 'Maid Service' kami dirancang untuk memberikan kemudahan dan kenyamanan dalam menjaga kebersihan rumah, kos, atau apartemen Anda. Kami menawarkan pembersihan menyeluruh yang tidak hanya mencakup kebersihan dasar, tetapi juga layanan tambahan seperti mencuci piring, laundry, dan pembersihan kulkas. Dengan tim profesional yang terlatih, kami memastikan setiap sudut rumah Anda bersih dan rapi.",
    tasks: [
      {
        name: "Menyapu",
        details: [],
      },
      {
        name: "Mengepel",
        details: [],
      },
      {
        name: "Pembersihan Debu",
        details: [
          "Pembersihan permukaan benda yang sensitif terhadap air",
          "Pembersihan furniture",
          "Pembersihan karpet",
          "Pembersihan sawang",
        ],
      },
      {
        name: "Pembersihan Gorden",
        details: [],
      },
      {
        name: "Mencuci Piring",
        details: [],
      },
      {
        name: "Pembersihan Kulkas",
        details: [],
      },
      {
        name: "Laundry",
        details: [],
      },
      {
        name: "Menyetrika Baju",
        details: [],
      },
    ],
  },
  {
    name: "Gardening Service",
    image:
      "https://res.cloudinary.com/dblibr1t2/image/upload/f_webp,q_80,w_1200/v1738733095/izy-clean-assets/serhiiyuep2kvnm7c7t6.jpg",
    type: "Outdoor",
    description: "Pembersihan taman dan halaman rumah atau kantor.",
    detail:
      "Layanan 'Gardening Service' kami menawarkan pembersihan dan perawatan taman serta halaman rumah atau kantor secara menyeluruh. Dengan fokus pada area outdoor, kami berkomitmen untuk menciptakan lingkungan yang hijau dan rapi, meningkatkan estetika serta kenyamanan ruang luar Anda.",
    tasks: [
      {
        name: "Menyapu Taman",
        details: [],
      },
      {
        name: "Memotong Rumput",
        details: [],
      },
      {
        name: "Merapikan Tanaman",
        details: [],
      },
      {
        name: "Menyiram Tanaman",
        details: [],
      },
      {
        name: "Mengelap Daun",
        details: [],
      },
      {
        name: "Pemberian Pupuk",
        details: [],
      },
      {
        name: "Pengendalian Hama",
        details: [],
      },
    ],
  },
  {
    name: "Moving Service",
    image:
      "https://res.cloudinary.com/dblibr1t2/image/upload/f_webp,q_80,w_1200/v1738733095/izy-clean-assets/jhyfm5b5gdb0gu3diikq.jpg",
    type: "Outdoor",
    description:
      "Layanan Angkut barang dan transport pindahan. Tidak termasuk pengemasan.",
    detail:
      "Layanan 'Moving Service' kami menyediakan solusi transportasi untuk pindahan barang. Kami memahami bahwa pindahan bisa menjadi urusan yang melelahkan dan merepotkan, dan kami hadir untuk membantu Anda dengan proses pengangkutan barang secara efisien dan aman.",
    tasks: [
      {
        name: "Armada Pengiriman",
        details: [],
      },
      {
        name: "Bantuan Bongkar dan Muat",
        details: [],
      },
      {
        name: "Live Tracking",
        details: [],
      },
      {
        name: "Driver Professional",
        details: [],
      },
      {
        name: "Box",
        details: [],
      },
    ],
  },
];
