import { useState } from "react";
import { generateHimpunan } from "../lib/simetri.js";
import { BulatanOrang } from "./BulatanOrang.js";
import { HasilTebakan } from "./HasilTebakan.js";
import { KatexExpr } from "./KatexExpr.js";
import { KisiKelompok } from "./KisiKelompok.js";
import { PanggungPeraga } from "./PanggungPeraga.js";

/**
 * Panggung C21 (#90). Audit daya tarik: C21 tidak punya peraga; kedua
 * bukti hanya teks (864 px). Di sini kedua bukti C(n,k) = C(n−1,k−1) +
 * C(n−1,k) DIJALANKAN berdampingan untuk k yang bisa diubah: kiri kartu
 * tim yang terbelah memuat/tanpa orang terakhir (bukti kombinatorial),
 * kanan pecahan faktorialnya dengan bilangan sungguhan (bukti aljabar).
 * Pelajar menebak dulu bukti mana yang masih berjalan di k = 0. Di tepi
 * (k = 0 atau k = n) pecahan aljabar memuat (−1)!, yang tidak ada,
 * sedangkan kartunya tetap bermakna: lajur "memuat" kosong.
 */
export interface PeragaDuaBuktiProps {
  readonly label: string;
  readonly pemicu: string;
  readonly nama: readonly string[];
  readonly kAwal: number;
  readonly lang?: "id" | "en";
  readonly onDicoba?: () => void;
}

type Pilihan = "kombinatorial" | "aljabar" | "keduanya";
const fakt = (n: number): number => (n <= 1 ? 1 : n * fakt(n - 1));
const C = (n: number, k: number) =>
  k < 0 || k > n ? 0 : fakt(n) / (fakt(k) * fakt(n - k));

export function PeragaDuaBukti({
  label,
  pemicu,
  nama,
  kAwal,
  lang = "id",
  onDicoba,
}: PeragaDuaBuktiProps) {
  const [tebakan, setTebakan] = useState<Pilihan | null>(null);
  const [k, setK] = useState(kAwal);
  const [dicoba, setDicoba] = useState(false);
  const n = nama.length;
  const m = n - 1;
  const terakhir = nama[n - 1] ?? "";

  const tim = generateHimpunan(n, k);
  const kunci = (h: readonly number[]) => h.join(",") || "kosong";
  const memuat = tim.filter((h) => h.includes(n - 1)).map(kunci);
  const tanpa = tim.filter((h) => !h.includes(n - 1)).map(kunci);
  const tersandung = k === 0 || k === n;

  const ubahK = (v: number) => {
    const baru = Math.max(0, Math.min(n, v));
    setK(baru);
    if ((baru === 0 || baru === n) && !dicoba) {
      setDicoba(true);
      onDicoba?.();
    }
  };

  const opsi: { id: Pilihan; teks: string }[] = [
    {
      id: "kombinatorial",
      teks: lang === "id" ? "Bukti kartu" : "The card proof",
    },
    {
      id: "aljabar",
      teks: lang === "id" ? "Bukti aljabar" : "The algebra proof",
    },
    { id: "keduanya", teks: lang === "id" ? "Keduanya" : "Both" },
  ];
  const tebakanUi = (
    <div className="flex flex-wrap items-center gap-2">
      {opsi.map((o) => (
        <button
          key={o.id}
          type="button"
          data-tebak-pilihan={o.id}
          aria-pressed={tebakan === o.id}
          disabled={tebakan !== null}
          onClick={() => setTebakan(o.id)}
          className={`rounded-full border-2 px-3 py-1 text-sm font-medium transition ${
            tebakan === o.id
              ? "border-indigo-600 bg-indigo-600 text-white"
              : "border-indigo-300 bg-white text-indigo-700 hover:border-indigo-500 disabled:opacity-40 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-300"
          }`}
        >
          {o.teks}
        </button>
      ))}
    </div>
  );

  const stepBtn =
    "h-9 w-9 rounded-full border-2 border-indigo-300 text-base font-semibold text-indigo-700 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-indigo-700 dark:text-indigo-200 dark:hover:bg-indigo-900/40";
  const kontrol = (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-slate-700 dark:text-slate-300">
        {lang === "id" ? "Banyak orang di tim, k:" : "Team size, k:"}
      </span>
      <span className="inline-flex items-center gap-3">
        <button
          type="button"
          data-k-kurang
          className={stepBtn}
          disabled={tebakan === null || k <= 0}
          onClick={() => ubahK(k - 1)}
        >
          −
        </button>
        <span
          data-dua-bukti-k={k}
          className="w-6 text-center text-2xl font-bold tabular-nums text-slate-900 dark:text-white"
        >
          {k}
        </span>
        <button
          type="button"
          data-k-tambah
          className={stepBtn}
          disabled={tebakan === null || k >= n}
          onClick={() => ubahK(k + 1)}
        >
          +
        </button>
      </span>
      {tebakan === null && (
        <p className="w-full text-xs text-slate-500 dark:text-slate-400">
          {lang === "id"
            ? "Tebak dulu, baru k bisa diubah."
            : "Guess first, then k can be changed."}
        </p>
      )}
    </div>
  );

  // Satu suku pecahan faktorial C(m, j) dengan bilangan sungguhan; j di luar
  // 0..m memunculkan faktorial negatif yang tidak ada.
  const suku = (j: number) => {
    const kiri = j < 0 || j > m;
    const a = j < 0 ? `(${j})!` : `${j}!`;
    const b = m - j < 0 ? `(${m - j})!` : `${m - j}!`;
    return kiri
      ? `\\binom{${m}}{${j}} = \\dfrac{${m}!}{${a}\\,${b}}`
      : `\\binom{${m}}{${j}} = \\dfrac{${m}!}{${a}\\,${b}} = ${C(m, j)}`;
  };

  const tepat = tebakan === "kombinatorial";
  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tepat}
        judul={
          tepat
            ? lang === "id"
              ? "Tepat: hanya bukti kartu."
              : "Spot on: only the card proof."
            : lang === "id"
              ? "Ternyata hanya bukti kartu."
              : "It turns out only the card proof does."
        }
      >
        {lang === "id"
          ? `Di tepi, pecahan aljabarnya memuat (−1)!, yang tidak ada, jadi bukti aljabar harus menyatakan syarat 1 ≤ k ≤ ${m} dan menangani tepinya sendiri. Kartunya tidak tersandung: "tim yang memuat ${terakhir}" tetap bermakna, lajurnya saja yang kosong. Di tengah, keduanya sampai ke bilangan yang sama.`
          : `At the edge, the algebra fraction contains (−1)!, which does not exist, so the algebra proof has to state the condition 1 ≤ k ≤ ${m} and handle the edges separately. The cards do not trip up: "teams that include ${terakhir}" still makes sense; that lane is just empty. In the middle, both reach the same number.`}
      </HasilTebakan>
    ) : undefined;

  return (
    <div
      data-dua-bukti
      data-aljabar-status={tersandung ? "tersandung" : "jalan"}
    >
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={tebakanUi}
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div data-kolom-bukti="kombinatorial">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
              {lang === "id" ? "Bukti kartu" : "Card proof"}
            </div>
            <KisiKelompok
              kartu={tim.map((h) => ({
                kunci: kunci(h),
                isi:
                  h.length === 0 ? (
                    <span className="text-sm text-slate-500">∅</span>
                  ) : (
                    <span className="flex items-center gap-0.5">
                      {h.map((i) => (
                        <BulatanOrang
                          key={i}
                          nama={nama[i] ?? ""}
                          indeks={i}
                          kecil={h.length > 3}
                        />
                      ))}
                    </span>
                  ),
              }))}
              kelompok={[memuat, tanpa]}
              kumpul
              kolomLepas={2}
              kolomKumpul={2}
              tinggiKartu={28}
              judulKelompok={(g) => (
                <span className="flex items-center gap-1">
                  <BulatanOrang nama={terakhir} indeks={n - 1} kecil />
                  <span>
                    {g === 0
                      ? lang === "id"
                        ? "memuat"
                        : "with"
                      : lang === "id"
                        ? "tanpa"
                        : "without"}
                  </span>
                  <span className="rounded-full bg-indigo-600 px-1.5 text-[0.65rem] font-bold text-white">
                    ×{g === 0 ? memuat.length : tanpa.length}
                  </span>
                </span>
              )}
            />
            <p className="mt-2 text-center text-sm text-slate-700 dark:text-slate-300">
              {tim.length} = {memuat.length} + {tanpa.length}
            </p>
          </div>
          <div data-kolom-bukti="aljabar" className="min-w-0">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
              {lang === "id" ? "Bukti aljabar" : "Algebra proof"}
            </div>
            <div className="space-y-2 overflow-x-auto">
              {[k - 1, k].map((j) => {
                const rusak = j < 0 || j > m;
                return (
                  <div
                    key={j}
                    data-suku-aljabar={rusak ? "rusak" : "jalan"}
                    className={`rounded-lg border px-2 py-1 ${rusak ? "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-900/20" : "border-slate-200 dark:border-slate-700"}`}
                  >
                    <KatexExpr expr={suku(j)} />
                    {rusak && (
                      <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                        {lang === "id"
                          ? "(−1)! tidak ada: rumus faktorial tidak bisa dipakai di sini."
                          : "(−1)! does not exist: the factorial formula cannot be used here."}
                      </p>
                    )}
                  </div>
                );
              })}
              <div className="text-center">
                {tersandung ? (
                  <span className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                    {lang === "id"
                      ? "Bukti aljabar berhenti."
                      : "The algebra proof stops."}
                  </span>
                ) : (
                  <KatexExpr
                    expr={`${C(m, k - 1)} + ${C(m, k)} = ${C(n, k)} = \\binom{${n}}{${k}}`}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </PanggungPeraga>
    </div>
  );
}
