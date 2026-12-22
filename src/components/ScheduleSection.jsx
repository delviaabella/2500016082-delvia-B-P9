import { useMemo, useState } from "react";

const STUDIO_BADGE_STYLES = {
  "2D": "border-slate-700 bg-slate-800 text-slate-200",
  IMAX: "border-blue-500/40 bg-blue-600/20 text-blue-300",
  "4DX": "border-cyan-500/40 bg-cyan-500/20 text-cyan-300",
};

function formatDateLabel(dateString) {
  if (dateString === "Semua Tanggal") return dateString;

  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;

  return new Intl.DateTimeFormat("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function ScheduleSection({ movieTitle, schedules = [], onShareSchedule }) {
  const CITIES = useMemo(() => {
    const baseCities = ["Yogyakarta", "Jakarta", "Bandung", "Surabaya"];
    const scheduleCities = schedules.map((item) => item.city).filter(Boolean);
    return ["Semua Kota", ...new Set([...baseCities, ...scheduleCities])];
  }, [schedules]);

  const DATES = useMemo(() => {
    const uniqueDates = Array.from(
      new Set(schedules.map((item) => item.date).filter(Boolean))
    ).sort();
    return ["Semua Tanggal", ...uniqueDates];
  }, [schedules]);

  const [selectedCity, setSelectedCity] = useState("Semua Kota");
  const [selectedDate, setSelectedDate] = useState("Semua Tanggal");
  const [cinemaQuery, setCinemaQuery] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(null);

  const filteredSchedules = useMemo(() => {
    const query = cinemaQuery.trim().toLowerCase();

    return schedules.filter((schedule) => {
      const matchCity =
        selectedCity === "Semua Kota" || schedule.city === selectedCity;
      const matchDate =
        selectedDate === "Semua Tanggal" || schedule.date === selectedDate;
      const matchCinema =
        !query || schedule.cinema.toLowerCase().includes(query);

      return matchCity && matchDate && matchCinema;
    });
  }, [schedules, selectedCity, selectedDate, cinemaQuery]);

  return (
    <section className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/30">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
            Jadwal Tayang &amp; Lokasi
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-white">
            Pilih Bioskop &amp; Jam Tayang
          </h2>
        </div>

        {/* Filter Kota (CITIES) & Pencarian Mall/Bioskop */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            aria-label="Filter kota"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-blue-500"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={cinemaQuery}
            onChange={(e) => setCinemaQuery(e.target.value)}
            placeholder="Cari nama mall atau bioskop..."
            aria-label="Cari nama mall atau bioskop"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 sm:w-64"
          />
        </div>
      </div>

      {/* Tab Hari / Tanggal (DATES) */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4">
        {DATES.map((date) => {
          const isActive = selectedDate === date;
          return (
            <button
              key={date}
              type="button"
              onClick={() => setSelectedDate(date)}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                isActive
                  ? "border-blue-400 bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                  : "border-slate-800 bg-slate-950 text-slate-300 hover:border-blue-500/50 hover:text-blue-300"
              }`}
            >
              {formatDateLabel(date)}
            </button>
          );
        })}
      </div>

      {/* Daftar Bioskop, Tipe Studio, Harga, dan Jam Tayang */}
      {filteredSchedules.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-950 px-5 py-10 text-center">
          <p className="text-sm font-semibold text-white">
            Jadwal bioskop tidak ditemukan
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Ubah pilihan kota, tanggal, atau kata kunci nama mall/bioskop.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSchedules.map((schedule) => {
            const studioClass =
              STUDIO_BADGE_STYLES[schedule.studio] ||
              "border-slate-700 bg-slate-800 text-slate-200";

            return (
              <div
                key={schedule.id}
                className="rounded-xl border border-slate-800 bg-slate-950/90 p-5 transition hover:border-blue-900/70"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        {schedule.cinema}
                      </h3>
                      <span
                        className={`rounded-md border px-2.5 py-0.5 text-xs font-bold ${studioClass}`}
                      >
                        {schedule.studio}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {schedule.city} &bull; {formatDateLabel(schedule.date)}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-slate-400">Harga Tiket</p>
                    <p className="text-base font-extrabold text-blue-400">
                      Rp {Number(schedule.price || 0).toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>

                {/* Tombol Jam Tayang */}
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {schedule.showtimes?.map((slot) => {
                    const isPassed = Boolean(
                      slot.isPast || slot.status === "passed"
                    );
                    const isFull = Boolean(
                      slot.isSoldOut || slot.status === "full"
                    );
                    const isDisabled = isPassed || isFull;

                    const isSelected =
                      selectedSlot?.scheduleId === schedule.id &&
                      selectedSlot?.time === slot.time;

                    return (
                      <button
                        key={`${schedule.id}-${slot.time}`}
                        type="button"
                        disabled={isDisabled}
                        onClick={() =>
                          setSelectedSlot({
                            scheduleId: schedule.id,
                            cinema: schedule.cinema,
                            city: schedule.city,
                            studio: schedule.studio,
                            date: schedule.date,
                            price: schedule.price,
                            time: slot.time,
                          })
                        }
                        className={`rounded-lg border px-4 py-2 text-xs font-bold transition ${
                          isDisabled
                            ? "cursor-not-allowed border-slate-800 bg-slate-800/80 text-slate-500"
                            : isSelected
                              ? "border-blue-400 bg-blue-600 text-white ring-2 ring-blue-400/40"
                              : "border-blue-500/40 bg-slate-900 text-blue-300 hover:border-blue-400 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        <span>{slot.time}</span>
                        {isPassed && (
                          <span className="ml-1.5 text-[10px] font-medium text-slate-500">
                            (Lewat)
                          </span>
                        )}
                        {!isPassed && isFull && (
                          <span className="ml-1.5 text-[10px] font-medium text-slate-500">
                            (Penuh)
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Ringkasan Jam yang Dipilih */}
      {selectedSlot && (
        <div className="flex flex-col gap-3 rounded-xl border border-blue-500/40 bg-blue-950/30 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5 text-sm">
            <p className="font-bold text-white">
              Jadwal Dipilih: {movieTitle} ({selectedSlot.studio})
            </p>
            <p className="text-xs text-slate-300">
              {selectedSlot.cinema} ({selectedSlot.city}) &bull;{" "}
              {formatDateLabel(selectedSlot.date)} pukul{" "}
              <span className="font-bold text-blue-400">
                {selectedSlot.time}
              </span>{" "}
              &bull; Rp{" "}
              {Number(selectedSlot.price || 0).toLocaleString("id-ID")}
            </p>
          </div>

          {typeof onShareSchedule === "function" && (
            <button
              type="button"
              onClick={() => onShareSchedule(selectedSlot)}
              className="w-fit rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-500"
            >
              Salin Jadwal Ini
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default ScheduleSection;
