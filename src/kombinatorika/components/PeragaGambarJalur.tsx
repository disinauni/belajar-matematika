import { useState } from "react";
import { cacahKeTitik, kataDariJalur, tampilKata } from "../lib/grid.js";
import type { JalurTitik } from "../lib/grid.js";
import { GridJalur } from "./GridJalur.js";
import { HasilTebakan } from "./HasilTebakan.js";
import { PanggungPeraga } from "./PanggungPeraga.js";
import { TebakAngka } from "./TebakAngka.js";

/**
 * Panggung C30 (#96). Audit daya tarik: melangkah di grid sudah mainan
 * yang bagus, tapi tidak ada yang ditebak. Di sini pelajar menebak dulu
 * banyaknya jalur, lalu menggambar satu jalur sendiri; katanya (K/A)
 * tertulis sendiri di bawah grid. Saat jalurnya lengkap, kata itu
 * memperlihatkan isinya: tepat m huruf K dan n huruf A, seperti setiap
 * jalur lain.
 */
export interface PeragaGambarJalurProps {
  readonly label: string;
  readonly pemicu: string;
  readonly m: number;
  readonly n: number;
  readonly opsiTebakan: readonly number[];
  readonly lang?: "id" | "en";
  readonly onDicoba?: () => void;
}

export function PeragaGambarJalur({
  label,
  pemicu,
  m,
  n,
  opsiTebakan,
  lang = "id",
  onDicoba,
}: PeragaGambarJalurProps) {
  const [tebakan, setTebakan] = useState<number | null>(null);
  const [jalur, setJalur] = useState<JalurTitik>([[0, 0]]);
  const [dicoba, setDicoba] = useState(false);
  const kata = kataDariJalur(jalur);
  const lengkap = kata.length === m + n;
  const jawaban = cacahKeTitik(m, n);
  const K = lang === "id" ? "K" : "R";
  const A = lang === "id" ? "A" : "U";

  const klik = (t: readonly [number, number]) => {
    const baru = [...jalur, t];
    setJalur(baru);
    if (kataDariJalur(baru).length === m + n && !dicoba) {
      setDicoba(true);
      onDicoba?.();
    }
  };

  const btn =
    "rounded border border-slate-300 px-2 py-0.5 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-600 dark:text-slate-200";
  const kontrol = (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className={btn}
        disabled={tebakan === null || jalur.length <= 1}
        onClick={() => setJalur(jalur.slice(0, -1))}
      >
        {lang === "id" ? "mundur satu" : "undo"}
      </button>
      <button
        type="button"
        data-ulang-jalur
        className={btn}
        disabled={tebakan === null || jalur.length <= 1}
        onClick={() => setJalur([[0, 0]])}
      >
        {lang === "id" ? "gambar jalur lain" : "draw another path"}
      </button>
      <p className="w-full text-xs text-slate-500 dark:text-slate-400">
        {tebakan === null
          ? lang === "id"
            ? "Tebak dulu, baru jalurnya bisa digambar."
            : "Guess first, then you can draw a path."
          : lengkap
            ? lang === "id"
              ? "Jalurnya lengkap. Gambar jalur lain dan bandingkan katanya."
              : "The path is complete. Draw another path and compare its word."
            : lang === "id"
              ? `Klik titik bercincin untuk melangkah ke kanan (K) atau ke atas (A), dari (0, 0) ke (${m}, ${n}).`
              : `Click a ringed point to step right (R) or up (U), from (0, 0) to (${m}, ${n}).`}
      </p>
    </div>
  );

  const hasil =
    dicoba && tebakan !== null ? (
      <HasilTebakan
        tepat={tebakan === jawaban}
        judul={
          tebakan === jawaban
            ? lang === "id"
              ? `Tepat: ${jawaban} jalur.`
              : `Spot on: ${jawaban} paths.`
            : lang === "id"
              ? `Tebakanmu ${tebakan}, ternyata ${jawaban}.`
              : `You guessed ${tebakan}; it is ${jawaban}.`
        }
      >
        {lang === "id"
          ? `Jalur apa pun ke (${m}, ${n}) harus maju ${m} kali ke kanan dan ${n} kali ke atas, jadi katanya selalu punya ${m} huruf ${K} dan ${n} huruf ${A}; yang berbeda hanya urutannya. Sebaliknya, setiap kata seperti itu bisa digambar menjadi tepat satu jalur. Jadi cukup memilih ${m} dari ${m + n} posisi untuk huruf ${K}: C(${m + n},${m}) = ${jawaban}.`
          : `Any path to (${m}, ${n}) has to move ${m} times right and ${n} times up, so its word always has ${m} letters ${K} and ${n} letters ${A}; only the order differs. The other way round, every such word draws exactly one path. So it is enough to choose ${m} of the ${m + n} positions for the letter ${K}: C(${m + n},${m}) = ${jawaban}.`}
      </HasilTebakan>
    ) : undefined;

  return (
    <div data-gambar-jalur={kata}>
      <PanggungPeraga
        label={label}
        pemicu={pemicu}
        tebakan={
          <TebakAngka
            opsi={opsiTebakan}
            nilai={tebakan}
            onPilih={setTebakan}
            lang={lang}
          />
        }
        kontrol={kontrol}
        hasil={hasil}
      >
        <div className="flex flex-col items-center gap-1">
          <GridJalur
            m={m}
            n={n}
            jalur={jalur}
            {...(tebakan !== null && !lengkap ? { onKlik: klik } : {})}
          />
          <div
            className="font-mono text-lg tracking-widest text-slate-800 dark:text-slate-100"
            data-kata-panggung={kata}
          >
            {tampilKata(kata, lang) || "·"}
            <span className="text-slate-300 dark:text-slate-600">
              {"_".repeat(m + n - kata.length)}
            </span>
          </div>
          {lengkap && (
            <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
              {lang === "id"
                ? `${m} huruf ${K}, ${n} huruf ${A}`
                : `${m} letters ${K}, ${n} letters ${A}`}
            </p>
          )}
        </div>
      </PanggungPeraga>
    </div>
  );
}
