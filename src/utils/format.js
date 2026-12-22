export function formatDurasi(menit) {
  if (!menit || Number.isNaN(Number(menit))) return "-";

  const totalMenit = Number(menit);
  const jam = Math.floor(totalMenit / 60);
  const sisaMenit = totalMenit % 60;

  if (jam === 0) return `${sisaMenit} menit`;
  if (sisaMenit === 0) return `${jam} jam`;
  return `${jam} jam ${sisaMenit} menit`;
}

export function formatTanggal(dateStr) {
  if (!dateStr) return "-";

  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
