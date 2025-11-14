"use client";

import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import { NavigationMenuDemo } from "@/components/layout/Navbar";
import Herosectionstatistik from "@/components/layout/Herosectionstatistik";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function StatistikPage() {
  const [showModal, setShowModal] = useState(false);

  // === Ref untuk menangkap elemen chart ===
  const barChartRef = useRef<HTMLDivElement>(null);
  const lineChartRef = useRef<HTMLDivElement>(null);

  // === Fungsi Scroll ke Bagian Tertentu ===
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  // === Fungsi untuk download chart jadi gambar PNG ===
  const handleDownloadChart = async (ref: React.RefObject<HTMLDivElement | null>, filename: string) => {

    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { backgroundColor: "#ffffff" });
    const link = document.createElement("a");
    link.download = `${filename}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // === Dummy data untuk grafik ===
  const dataKoleksi = [
    { tahun: 2019, cetak: 1200, rekam: 800, total: 2000 },
    { tahun: 2020, cetak: 1100, rekam: 950, total: 2050 },
    { tahun: 2021, cetak: 1300, rekam: 970, total: 2270 },
    { tahun: 2022, cetak: 1400, rekam: 980, total: 2380 },
    { tahun: 2023, cetak: 1250, rekam: 1050, total: 2300 },
  ];

  const dataPenerbit = [
    { tahun: 2018, penerbit: 40, serah: 50 },
    { tahun: 2019, penerbit: 55, serah: 70 },
    { tahun: 2020, penerbit: 60, serah: 80 },
    { tahun: 2021, penerbit: 75, serah: 95 },
    { tahun: 2022, penerbit: 85, serah: 110 },
    { tahun: 2023, penerbit: 95, serah: 120 },
  ];

  return (
    <>
      {/* === Navbar === */}
      <NavigationMenuDemo />

      {/* === Hero Section Statistik === */}
      <Herosectionstatistik scrollToSection={scrollToSection} />

      {/* === Statistik & Capaian === */}
      <section className="py-20 bg-white text-center px-6 md:px-16">
        <h2 className="text-3xl font-semibold text-blue-950 mb-12">
          Statistik & Capaian
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            ["12.000+", "Koleksi Tersimpan"],
            ["1.500+", "Karya Rekam"],
            ["250+", "Penerbit Daerah"],
            ["1950-an", "Arsip Tertua"],
          ].map(([angka, label]) => (
            <div
              key={label}
              className="bg-blue-50 border border-blue-200 rounded-xl py-8 px-6 shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-bold text-blue-900 mb-2">{angka}</h3>
              <p className="text-gray-700 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === Data dan Visualisasi Koleksi Deposit === */}
      <section className="py-20 bg-white text-center px-6 md:px-20">
        <h2 className="text-3xl font-semibold text-blue-950 mb-2">
          Data dan Visualisasi Koleksi Deposit
        </h2>
        <h3 className="text-2xl font-medium text-blue-950 mb-10">Daerah</h3>

        <div className="max-w-5xl mx-auto bg-blue-50 border border-blue-200 rounded-xl shadow-lg p-10 text-gray-700 leading-relaxed text-justify">
          <p className="mb-4">
            Sebagai bagian dari fungsi pelestarian dan dokumentasi intelektual daerah,
            Perpustakaan Deposit secara berkelanjutan menghimpun dan mencatat seluruh karya cetak serta karya rekam
            yang diterbitkan di wilayah Provinsi Jawa Barat.
          </p>
          <p>
            Halaman ini menyajikan statistik dan visualisasi koleksi deposit daerah dalam bentuk grafik
            interaktif yang menggambarkan perkembangan jumlah karya, penerbit, dan jenis koleksi dari tahun ke tahun.
          </p>
        </div>
      </section>

      {/* === Visualisasi Data Koleksi === */}
      <section className="py-20 bg-white text-center px-6 md:px-20">
        <h2 className="text-3xl font-semibold text-blue-950 mb-3">
          Visualisasi Data Koleksi
        </h2>
        <p className="text-2xl font-medium text-blue-950 mb-10">
          Grafik interaktif untuk memahami perkembangan dan tren koleksi deposit daerah
        </p>

        {/* === Grafik 1: Pertumbuhan Koleksi === */}
        <div className="bg-blue-50 rounded-xl shadow-md p-8 mb-14 max-w-5xl mx-auto">
          <h3 className="text-xl font-semibold text-blue-950 mb-4">
            Pertumbuhan Koleksi Pertahun
          </h3>

          <div className="flex justify-end gap-4 mb-4">
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-200 text-blue-950 font-medium py-2 px-4 rounded-md hover:bg-blue-300 transition"
            >
              Pilih & Download
            </button>
            <button
              onClick={() => handleDownloadChart(barChartRef, "Pertumbuhan_Koleksi")}
              className="bg-[#3F5E84] text-white font-medium py-2 px-4 rounded-md hover:bg-blue-950 transition"
            >
              Download Chart
            </button>
          </div>

          <div ref={barChartRef}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataKoleksi}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tahun" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="cetak" fill="#4F46E5" name="Karya Cetak" />
                <Bar dataKey="rekam" fill="#60A5FA" name="Karya Rekam" />
                <Bar dataKey="total" fill="#93C5FD" name="Total" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* === Grafik 2: Tren Serah Simpan === */}
        <div className="bg-blue-50 rounded-xl shadow-md p-8 max-w-5xl mx-auto">
          <h3 className="text-xl font-semibold text-blue-950 mb-4">
            Tren Serah Simpan Penerbit Daerah
          </h3>

          <div className="flex justify-end gap-4 mb-4">
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-200 text-blue-950 font-medium py-2 px-4 rounded-md hover:bg-blue-300 transition"
            >
              Pilih & Download
            </button>
            <button
              onClick={() => handleDownloadChart(lineChartRef, "Tren_Serah_Simpan")}
              className="bg-[#3F5E84] text-white font-medium py-2 px-4 rounded-md hover:bg-blue-950 transition"
            >
              Download Chart
            </button>
          </div>

          <div ref={lineChartRef}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dataPenerbit}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tahun" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="penerbit" stroke="#6366F1" strokeWidth={2} name="Jumlah Penerbit" />
                <Line type="monotone" dataKey="serah" stroke="#EC4899" strokeWidth={2} name="Jumlah Serah Simpan" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* === Tabel Data Lengkap === */}
     <section className="py-20 bg-white px-6 md:px-20">
  <div className="max-w-6xl mx-auto">

    {/* Judul + Tombol dalam satu baris */}
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-3xl font-semibold text-blue-950">
        Tabel Data Lengkap
      </h2>

      <button
        onClick={() => setShowModal(true)}
        className="bg-[#3F5E84] text-white font-medium py-2 px-6 rounded-md hover:bg-blue-950 transition"
      >
        Pilih & Download
      </button>
    </div>

    <div className="overflow-x-auto rounded-xl shadow-lg border border-blue-200">
  <table className="min-w-full bg-white border-collapse text-center">
    <thead className="bg-[#3F5E84] text-white text-sm md:text-base">
      <tr>
        <th className="py-3 px-4 border border-blue-[#154D71]">Tahun</th>
        <th className="py-3 px-4 border border-blue-[#154D71]">Karya Cetak</th>
        <th className="py-3 px-4 border border-blue-[#154D71]">Karya Rekam</th>
        <th className="py-3 px-4 border border-blue-[#154D71]">Total Koleksi</th>
        <th className="py-3 px-4 border border-blue-[#154D71]">Penerbit Aktif</th>
      </tr>
    </thead>
    <tbody className="text-gray-700 text-sm md:text-base">
      {[2020, 2021, 2022, 2023, 2024, 2025].map((tahun, i) => (
        <tr key={tahun} className="hover:bg-blue-50 transition">
          <td className="py-3 px-4 border border-blue-[#154D71]">{tahun}</td>
          <td className="py-3 px-4 border border-blue-[#154D71]">{1600 + i * 100}</td>
          <td className="py-3 px-4 border border-blue-[#154D71]">{400 + i * 20}</td>
          <td className="py-3 px-4 border border-blue-[#154D71]">{1900 + i * 50}</td>
          <td className="py-3 px-4 border border-blue-[#154D71]">{45 + i * 5}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>


  </div>
</section>


      {/* === Modal Pilih & Download === */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-blue-50 rounded-xl p-6 shadow-lg w-80">
            <h3 className="text-lg font-semibold text-blue-950 mb-4">Pilih Data untuk Download</h3>

            <div className="mb-4">
              <p className="font-medium text-gray-700 mb-2">Pilih Tahun</p>
              {["2020", "2021", "2022", "2023", "2024"].map((tahun) => (
                <label key={tahun} className="flex items-center gap-2 mb-1">
                  <input type="checkbox" defaultChecked />
                  <span>{tahun}</span>
                </label>
              ))}
            </div>

            <div className="mb-4">
              <p className="font-medium text-gray-700 mb-2">Pilih Jenis Data</p>
              {["Karya Cetak", "Karya Rekam", "Total"].map((jenis) => (
                <label key={jenis} className="flex items-center gap-2 mb-1">
                  <input type="checkbox" defaultChecked={jenis !== "Total"} />
                  <span>{jenis}</span>
                </label>
              ))}
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400"
              >
                Batal
              </button>
              <button className="bg-[#3F5E84] text-white px-4 py-2 rounded-md hover:bg-blue-950">
                Download CSV
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
