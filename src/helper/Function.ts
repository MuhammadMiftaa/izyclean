export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();

  const diffMinutes = Math.floor(diffMs / 60000);
  if (diffMinutes < 1) return "Baru saja";
  if (diffMinutes < 60) return `${diffMinutes} menit yang lalu`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} jam yang lalu`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} hari yang lalu`;

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths} bulan yang lalu`;

  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears} tahun yang lalu`;
}

export function formatUploadDate(dateString: string): string {
  const date = new Date(dateString);

  // Nama bulan dalam bahasa Indonesia
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  // Format jam & menit dengan dua digit
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");

  return `Diunggah pada ${day} ${month} ${year} | ${hours}:${minutes} WIB`;
}

export function toSlug(text: string): string {
  return text
    .toLowerCase() // Ubah ke huruf kecil
    .trim() // Hapus spasi di awal & akhir
    .replace(/[^\w\s-]/g, "") // Hapus karakter non-alphanumeric kecuali spasi dan tanda hubung
    .replace(/\s+/g, "-") // Ganti spasi dengan "-"
    .replace(/-+/g, "-"); // Hindari tanda "-" ganda
}