"use client";

import { NavigationMenuDemo } from "@/components/layout/Navbar";
import HeroSection from "@/components/layout/Herosection";
import { motion } from "framer-motion";


export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <NavigationMenuDemo />
      <HeroSection />

      {/* === LAYANAN UNGGULAN === */}
      <section id="unggulan" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-semibold text-blue-950 mb-10">
          Layanan Unggulan
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 justify-center px-6 md:px-16">
          {[
            {
              img: "/cardkid.jpeg",
              title: "KID (Katalog Induk Daerah)",
              desc: "Telusuri Koleksi!",
            },
            {
              img: "/cardbid.jpeg",
              title: "BID (Bibliografi Daerah)",
              desc: "Lihat Bibliografi!",
            },
            {
              img: "/cardmediaalihnasahkuno.jpeg",
              title: "Media Alih Naskah Kuno",
              desc: "Jelajahi Naskah Kuno!",
            },
            {
              img: "/cardstatistikkoleksi.jpeg",
              title: "Statistik Koleksi",
              desc: "Lihat Statistik!",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white border rounded-2xl shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="p-5 flex flex-col h-full">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-48 object-cover rounded-t-xl mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>
                <button className="mt-auto bg-[#3F5E84] text-white py-2 rounded-lg font-semibold hover:bg-blue-950 transition">
                  {item.desc}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === KOLEKSI UNGGULAN === */}
      <section id="koleksi" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-semibold text-blue-950 mb-4">
          Koleksi Unggulan
        </h2>
        <p className="text-2xl font-medium text-blue-950 mb-12">
          Jelajahi kekayaan koleksi warisan budaya dan intelektual daerah
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          {[
            {
              img: "/cardbukuterbitanlokal.jpeg",
              title: "Buku Terbitan Lokal",
              desc: "Karya penulis lokal yang memperkaya khazanah literatur daerah.",
              btn: "Lihat Selengkapnya!",
            },
            {
              img: "/cardnasahkuno.jpeg",
              title: "Naskah Kuno",
              desc: "Koleksi naskah kuno warisan budaya daerah yang bernilai tinggi.",
              btn: "Lihat Selengkapnya!",
            },
            {
              img: "/card3.jpeg",
              title: "Hasil Karya Intelektual",
              desc: "Mendukung pelestarian karya intelektual dan hasil penelitian daerah.",
              btn: "Lihat Selengkapnya!",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white border shadow-lg rounded-xl p-6 hover:shadow-2xl transition flex flex-col items-center"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-48 object-cover rounded-t-xl mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-6">{item.desc}</p>
              <button className=" bg-[#3F5E84] hover:bg-blue-950 text-white px-5 py-2 rounded-lg font-medium">
                {item.btn}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* === STATISTIK & CAPAIAN === */}
      <section id="statistik" className="bg-white py-20 text-center">
        <h2 className="text-3xl font-semibold text-blue-950 mb-10">
          Statistik & Capaian
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          {[
            { angka: "1.000+", teks: "Koleksi Buku" },
            { angka: "550+", teks: "Anggota Aktif" },
            { angka: "150+", teks: "Pengunjung Harian" },
            { angka: "250+", teks: "Kegiatan Literasi" },
          ].map((item, i) => (
            <div key={i} className="bg-blue-50 border border-blue-200 rounded-xl shadow-md p-5 hover:shadow-xl transition flex flex-col">
              <p className="text-2xl font-bold text-blue-900">{item.angka}</p>
              <p className="text-gray-600">{item.teks}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <img
            src="/images/statistik-grafik.png"
            alt="Statistik Koleksi Berdasarkan Karya"
            className="rounded-xl w-full shadow-md"
          />
        </div>
      </section>

      {/* === TESTIMONI === */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-3xl font-semibold text-blue-950 mb-3">
          Testimoni Pengguna
        </h2>
        <p className="text-2xl font-medium text-blue-950 mb-12">
          Apa kata mereka yang telah menggunakan layanan kami
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          {[
            {
              isi: "Perpustakaan Deposit sangat membantu penelitian saya...",
              nama: "Dr. Rizki Ahmad",
              profesi: "Peneliti Sejarah",
            },
            {
              isi: "Katalog Induk Daerah sangat memudahkan saya...",
              nama: "Siti Aminah",
              profesi: "Mahasiswa",
            },
            {
              isi: "Layanan yang profesional dan koleksi yang lengkap...",
              nama: "Budi Prasetyo, M.Si",
              profesi: "Akademisi",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-blue-50 border border-blue-200 rounded-2xl shadow-sm p-6 text-left hover:shadow-md transition"
            >
              <p className="text-gray-700 italic mb-4">“{item.isi}”</p>
              <h3 className="font-semibold text-blue-950">{item.nama}</h3>
              <p className="text-gray-500 text-sm">{item.profesi}</p>
            </div>
          ))}
        </div>
      </section>

{/* === FORM TESTIMONI === */}
<section className="py-20 bg-white flex justify-center">
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true }}
    className="bg-blue-50 border border-blue-200 rounded-2xl shadow-md p-8 w-[90%] max-w-md text-center transform hover:shadow-lg transition-all duration-300"
  >
    <h2 className="text-2xl font-semibold text-blue-950 mb-6 flex items-center justify-center gap-2">
      Tulis Testimoni Kamu
      <span className="text-sky-500 text-2xl">✦</span>
    </h2>

    <form className="flex flex-col space-y-4">
      <motion.input
        whileFocus={{ scale: 1.02 }}
        type="text"
        placeholder="Nama Lengkap"
        className="bg-blue-100 placeholder-blue-800/60 text-blue-900 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300 transition-all"
      />
      <motion.input
        whileFocus={{ scale: 1.02 }}
        type="text"
        placeholder="Instansi / Profesi"
        className="bg-blue-100 placeholder-blue-800/60 text-blue-900 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300 transition-all"
      />
      <motion.textarea
        whileFocus={{ scale: 1.02 }}
        rows={4}
        placeholder="Ceritain pengalaman kamu di layanan ini...."
        className="bg-blue-100 placeholder-blue-800/60 text-blue-900 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300 resize-none transition-all"
      ></motion.textarea>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        type="submit"
        className=" bg-[#3F5E84] hover:bg-blue-950 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition"
      >
        Kirim Sekarang 🚀
      </motion.button>
    </form>
  </motion.div>
</section>
    </>
  );
}
