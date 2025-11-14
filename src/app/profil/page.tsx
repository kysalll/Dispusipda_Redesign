"use client";

import { NavigationMenuDemo } from "@/components/layout/Navbar";
import HeroSectionProfil from "@/components/layout/Herosectionprofil";
import { FaBalanceScale, FaArchive, FaGlobeAsia, FaUniversity  } from "react-icons/fa";
import { HiOutlineDocumentText } from "react-icons/hi";


export default function ProfilPage() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* === Navbar === */}
      <NavigationMenuDemo />

      {/* === Hero Section Profil === */}
      <HeroSectionProfil scrollToSection={scrollToSection} />

           {/* === Apa Itu Perpustakaan Deposit === */}
    <section className="py-20 bg-white px-6 md:px-16 text-gray-800">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">
    {/* Bagian kiri - teks */}
    <div className="flex flex-col justify-center">
      <h2 className="text-3xl font-semibold text-blue-950 mb-4">
        Apa Itu Perpustakaan Deposit?
      </h2>
      <p className="text-gray-700 leading-relaxed mb-4 text-justify">
        Perpustakaan Deposit adalah lembaga yang berfungsi untuk menghimpun,
        menyimpan, melestarikan, dan menyediakan akses terhadap karya cetak dan
        karya rekam yang diterbitkan di Indonesia. Tujuan utamanya adalah
        melindungi warisan intelektual dan budaya bangsa, agar tetap lestari dan
        dapat dimanfaatkan oleh generasi sekarang maupun yang akan datang.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4 text-justify">
        Melalui sistem serah simpan karya cetak dan karya rekam/deposit, setiap
        penerbit, produsen karya rekam, lembaga pemerintah, maupun instansi
        pendidikan wajib menyerahkan salinan terbitannya kepada lembaga yang
        ditunjuk oleh pemerintah, seperti Perpustakaan Nasional Republik
        Indonesia dan Perpustakaan Daerah Provinsi.
      </p>
      <p className="text-gray-700 leading-relaxed text-justify">
        Perpustakaan Deposit Daerah memiliki peran penting dalam menghimpun dan
        melestarikan karya lokal, seperti buku, majalah, laporan penelitian,
        naskah, peta, dan rekaman audio visual yang diterbitkan atau diproduksi
        di wilayah Provinsi. Koleksi ini menjadi arsip pengetahuan dan budaya
        daerah yang berharga serta sumber informasi bagi penelitian dan
        pendidikan.
      </p>
    </div>

    {/* Bagian kanan - video */}
    <div className="flex items-center justify-center h-full">
      <video
        src="/perpustakaandepositrevisi.mp4"
        controls
        autoPlay
        loop
        muted
        className="w-full h-full max-h-[500px] rounded-xl shadow-lg object-contain bg-white"
      />
    </div>
  </div>
</section>


   {/* === Dasar Hukum === */}
 <section className="py-20 bg-white px-6 md:px-16 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Judul kiri dengan icon React */}
        <div className="mb-10 flex items-center gap-3">
          <FaBalanceScale className="text-blue-950 text-5xl" />
          <h2 className="text-3xl font-semibold text-blue-950">
            Dasar Hukum Perpustakaan Deposit
          </h2>
        </div>

        {/* Grid isi */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              judul: "Undang-Undang Nomor 13 Tahun 2018",
              isi: "Tentang Serah Simpan Karya Cetak dan Karya Rekam",
            },
            {
              judul: "Undang-Undang Nomor 43 Tahun 2007",
              isi: "Tentang Perpustakaan Nasional dan Daerah",
            },
            {
              judul:
                "Peraturan Kepala Perpustakaan Nasional Republik Indonesia Nomor 5 Tahun 2017",
              isi: "Tentang Pelaksanaan Serah Simpan Karya Cetak dan Karya Rekam",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-blue-50 border border-blue-200 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-blue-950 font-semibold mb-2">{item.judul}</h3>
              <p className="text-gray-700 text-sm">{item.isi}</p>
            </div>
          ))}
        </div>

        {/* Tombol tetap di tengah */}
        <div className="flex justify-center mt-10">
          <button className="bg-[#3F5E84] hover:bg-blue-950 text-white font-medium py-3 px-8 rounded-lg transition">
            Lihat Dokumen Lengkap
          </button>
        </div>
      </div>
    </section>

      {/* === Peran Strategis === */}
      <section className="py-20 bg-white px-6 md:px-16 text-gray-800">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-blue-950 mb-10">
          Peran Strategis Perpustakaan Deposit Daerah
        </h2>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          {[
            {
              icon: <HiOutlineDocumentText className="text-3xl text-blue-950" />,
              teks: (
                <>
                  Menghimpun dan Mendokumentasikan <br />
                  Semua Karya Terbitan Lokal <br />
                  Di Wilayah Provinsi.
                </>
              ),
            },
            {
              icon: <FaArchive className="text-3xl text-blue-950" />,
              teks: (
                <>
                  Melestarikan Hasil Karya Masyarakat <br />
                  Daerah Sebagai Warisan Budaya <br />
                  dan Ilmu Pengetahuan.
                </>
              ),
            },
            {
              icon: <FaGlobeAsia className="text-3xl text-blue-950" />,
              teks: (
                <>
                  Menyediakan Akses Informasi <br />
                  Bagi Masyarakat, Peneliti, dan <br />
                  Pelajar.
                </>
              ),
            },
            {
              icon: <FaUniversity className="text-3xl text-blue-950" />,
              teks: (
                <>
                  Meningkatkan kesadaran penerbit dan <br />
                  masyarakat terhadap pentingnya <br />
                  pelestarian karya cetak dan karya rekam.
                </>
              ),
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-blue-50 border border-blue-200 p-6 rounded-xl shadow hover:shadow-lg transition flex items-start gap-4"
            >
              <div className="shrink-0">{item.icon}</div>
              <p className="text-gray-800 text-sm leading-relaxed">
                {item.teks}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
