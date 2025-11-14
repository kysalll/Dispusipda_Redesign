"use client";

import { NavigationMenuDemo } from "@/components/layout/Navbar";
import HeroSection from "@/components/layout/Herosectionbid";
import { Button } from "@/components/ui/button"; // ⬅️ tambahkan ini
import { FaDatabase, FaNetworkWired, FaBookReader, FaSearch, FaChartLine, FaHandsHelping, FaBalanceScale,} from "react-icons/fa";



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
      <HeroSection scrollToSection={scrollToSection} />

{/* === Apa itu BID === */}
      <section
        id="tentang-bid"
        className="py-20 bg-white px-6 md:px-16 text-gray-800"
      >
        <h2 className="text-3xl font-semibold text-center text-blue-950 mb-6">
          Apa itu Bibliografi Induk Daerah?
        </h2>

        <div className="max-w-4xl mx-auto bg-blue-50 border border-blue-200 rounded-xl p-8 shadow-md leading-relaxed">
          <p>
           Bibliografi Induk Daerah (BID) adalah sistem pendataan dan pengelolaan informasi yang berisi daftar karya cetak dan karya rekam yang diterbitkan, diproduksi, atau memiliki keterkaitan dengan suatu daerah tertentu. BID menjadi bentuk nyata pelaksanaan fungsi pelestarian dan pendokumentasian hasil budaya, ilmu pengetahuan, dan pemikiran masyarakat daerah, yang merupakan bagian integral dari tugas Perpustakaan Deposit Daerah.
Berbeda dengan katalog induk yang berfokus pada koleksi yang dimiliki perpustakaan, bibliografi induk menyoroti informasi tentang karya yang diterbitkan di wilayah tersebut, terlepas dari lokasi penyimpanannya. Dengan demikian, BID berfungsi sebagai sumber rujukan bibliografis resmi yang mencerminkan produktivitas intelektual dan dinamika penerbitan daerah.
          </p>
        </div>
      </section>

     {/* === Tujuan dan Fungsi === */}
<section className="py-20 bg-white text-center text-gray-800">
  <h2 className="text-3xl font-semibold text-blue-950 mb-10">
    Tujuan dan Fungsi
  </h2>

  <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
    {[
      {
        icon: <FaDatabase className="text-blue-950 text-4xl mb-3" />,
        desc: "Menghimpun dan mendokumentasi seluruh karya cetak dan karya rekam yang diterbitkan di wilayah provinsi.",
      },
      {
        icon: <FaNetworkWired className="text-blue-950 text-4xl mb-3" />,
        desc: "Memperkuat posisi daerah dalam jaringan bibliografi nasional dan internasional.",
      },
      {
        icon: <FaHandsHelping className="text-blue-950 text-4xl mb-3" />,
        desc: "Mendukung pelaksanaan fungsi deposit daerah dalam pelestarian hasil karya masyarakat.",
      },
      {
        icon: <FaSearch className="text-blue-950 text-4xl mb-3" />,
        desc: "Menjadi sarana temu kembali informasi bibliografis secara cepat, akurat, dan terstandar.",
      },
      {
        icon: <FaChartLine className="text-blue-950 text-4xl mb-3" />,
        desc: "Menjadi alat ukur perkembangan penerbitan dan literasi daerah dari waktu ke waktu.",
      },
      {
        icon: <FaBookReader className="text-blue-950 text-4xl mb-3" />,
        desc: "Mendorong pemanfaatan informasi bibliografis sebagai sumber rujukan bagi penelitian, kebijakan, dan pengembangan kebudayaan daerah.",
      },
    ].map((item, i) => (
      <div
        key={i}
        className="bg-blue-50 border border-blue-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center min-h-[160px] border border-blue-100"
      >
        {item.icon}
        <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
      </div>
    ))}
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
   
      {/* === Peran BID dalam Ekosistem Deposit === */}
     <section className="py-20 bg-white text-center text-gray-800">
        <h2 className="text-3xl font-semibold text-blue-950 mb-6">
          Peran BID dalam Ekosistem Deposit
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto px-6">
          {[
            "Menyediakan data BIBLIOGRAFIS terstandar yang menjadi dasar penyusunan statistik penerbitan daerah",
            "Mendukung penyusunan Katalog Induk Daerah dan Katalog Induk Nasional(KIN)",
            "Meningkatkan visibilitas karya lokal dalam jaringan informasi nasional dan global",
            "Menjadi memori kolektif daerah yang mencerminkan dinamika, budaya, ekonomi, dan ilmu pengetahuan",
          ].map((title, i) => (
            <div
              key={i}
              className="bg-blue-50 border border-blue-200 p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-700">{title}</p>
            </div>
          ))}
        </div>

        <Button className="mt-10 bg-[#3F5E84] text-white px-8 py-3 rounded-xl hover:bg-blue-950">
          Lihat Dokumen Lengkap
        </Button>
      </section>  

{/* === Koleksi Digital Kami === */}
<section className="py-20 bg-white text-center text-gray-800">
  <h2 className="text-3xl font-semibold text-blue-950 mb-10">
    Koleksi Digital Kami
  </h2>

  <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="bg-blue-50 border border-blue-200 rounded-2xl shadow-md hover:shadow-lg transition p-6 flex flex-col items-center"
      >
        <img
          src="/cover_kid_sample.png"
          alt={`BID ${i}`}
          className="w-56 mb-6 rounded-xl"
        />
        <h3 className="text-lg font-semibold text-blue-950 mb-2">
          Katalog Induk Daerah Jawa Barat
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Wawasan Lengkap Wilayah Kebah
        </p>
        <Button className="bg-[#3F5E84] text-white hover:bg-blue-950 rounded-lg">
          Lihat Selengkapnya  
        </Button>
      </div>
    ))}
  </div>
</section>
    </>
  );
}
