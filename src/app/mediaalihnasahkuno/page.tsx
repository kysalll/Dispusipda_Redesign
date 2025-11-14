"use client";

import { NavigationMenuDemo } from "@/components/layout/Navbar";
import HeroSection from "@/components/layout/Herosectionmediaalihnasahkuno";
import { IoChevronDown } from "react-icons/io5"
import { FaBalanceScale } from "react-icons/fa";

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

{/* === MENGAPA ALIH MEDIA ITU PENTING === */}
  <section className="py-20 bg-white text-center px-6 md:px-16">
      <h2 className="text-3xl font-semibold text-blue-950 mb-12">
        Mengapa Alih Media Itu Penting ?
      </h2>

      {/* === 3 Card Atas === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10 max-w-6xl mx-auto">
        {[
          {
            teks: "Menyelamatkan isi naskah dari kerusakan",
          },
          {
            teks: "Memudahkan akses bagi peneliti dan masyarakat tanpa mengganggu kondisi naskah asli.",
          },
          {
            teks: "Meningkatkan nilai guna dan keberlanjutan koleksi warisan budaya daerah.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-blue-50 border border-blue-200 rounded-xl shadow-sm hover:shadow-md transition 
                       flex flex-col items-center justify-between text-center py-10 px-6"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="bg-[#3F5E84] w-12 h-12 flex items-center justify-center rounded-full shadow-md">
                <IoChevronDown className="text-white text-2xl" />
              </div>
            </div>
            <p className="text-blue-950 font-medium text-sm md:text-base leading-relaxed max-w-[250px]">
              {item.teks}
            </p>
          </div>
        ))}
      </div>

      {/* === 1 Card Tengah === */}
      <div className="flex justify-center">
        <div
          className="bg-blue-50 border border-blue-200 rounded-xl shadow-sm hover:shadow-md transition 
                     flex flex-col items-center justify-between text-center py-10 px-10 max-w-3xl"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="bg-[#3F5E84] w-12 h-12 flex items-center justify-center rounded-full shadow-md">
              <IoChevronDown className="text-white text-2xl" />
            </div>
          </div>
          <p className="text-blue-950 font-medium text-sm md:text-base leading-relaxed max-w-2xl">
            Mendukung program serah simpan karya cetak dan karya rekam sebagai
            bagian dari fungsi pelestarian Perpustakaan Deposit.
          </p>
        </div>
      </div>
    </section>

{/* === TEKNOLOGI BERTEMU TRADISI === */}
<section className="py-20 bg-white text-center px-6 md:px-16">
  <h2 className="text-3xl font-semibold text-blue-950 mb-2">
    Teknologi Bertemu Tradisi
  </h2>
  <p className="text-2xl font-medium text-blue-950 mb-10">
    Menjaga Masa Lalu Dengan Teknologi Masa Kini
  </p>

  <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 max-w-4xl mx-auto text-gray-700 leading-relaxed text-justify">
    <p className="mb-4 text-blue-950 font-medium">
      Alih Media Naskah Kuno merupakan salah satu layanan penting dari Perpustakaan Deposit, yang bertujuan untuk melestarikan dan memperluas akses terhadap koleksi naskah kuno yang memiliki nilai sejarah, budaya, dan intelektual tinggi.
    </p>
    <p className="mb-4 text-blue-950 font-medium">
      Melalui kegiatan alih media, naskah kuno yang rentan rusak karena usia, kondisi lingkungan, atau faktor biologis dialihkan ke dalam bentuk digital (digital preservation). Proses ini dilakukan dengan menggunakan teknologi pemindaian resolusi tinggi dan sistem penyimpanan digital yang aman.
Kegiatan ini tidak hanya berfungsi sebagai upaya pelestarian fisik, tetapi juga mendukung aksesibilitas informasi bagi peneliti, akademisi, maupun masyarakat luas tanpa harus menyentuh bahan aslinya yang rapuh.
    </p>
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
      {/* === Peran KID dalam Ekosistem Deposit === */}
<section className="py-20 bg-white text-gray-800 text-center px-6 md:px-16">
  <h2 className="text-3xl font-semibold text-blue-950 mb-2">
    Peran KID dalam Ekosistem Deposit
  </h2>
  <p className="text-2xl font-medium text-blue-950 mb-10">
    Jembatan Antara Fungsi Pelestarian dan Layanan
  </p>

  <div className="max-w-4xl mx-auto bg-blue-50 border border-blue-200 rounded-xl shadow-md p-8 text-gray-700 leading-relaxed">
    <p>
      Katalog Induk Daerah (KID) merupakan jembatan antara fungsi pelestarian dan fungsi layanan dalam ekosistem
      perpustakaan deposit. Melalui KID, seluruh karya cetak dan karya rekam yang berasal dari berbagai institusi
      dapat terdokumentasikan, terjaga keberlanjutannya, dan mudah diakses secara digital oleh masyarakat luas.
    </p>
  </div>
</section>


{/* === PROSES DIGITALISASI === */}
<section className="py-20 bg-white text-center px-6 md:px-16">
  <h2 className="text-3xl font-semibold text-blue-950 mb-2">
    Proses Digitalisasi
  </h2>
  <p className="text-2xl font-medium text-blue-950 mb-10">
    Teknologi Terkini Untuk Hasil Terbaik
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
    {[
      {
        img: "/images/seleksi.png",
        judul: "Seleksi Naskah",
        teks: "Menentukan naskah yang layak untuk proses digitalisasi berdasarkan kondisi dan nilai sejarahnya.",
      },
      {
        img: "/images/pemindaian.png",
        judul: "Pemindaian",
        teks: "Proses pemindaian dilakukan menggunakan peralatan beresolusi tinggi untuk menjaga detail visual.",
      },
      {
        img: "/images/penyimpanan.png",
        judul: "Penyimpanan",
        teks: "Data hasil digitalisasi disimpan secara aman menggunakan sistem arsip digital berbasis cloud.",
      },
      {
        img: "/images/akses.png",
        judul: "Akses Publik",
        teks: "Hasil digitalisasi dapat diakses oleh masyarakat melalui portal koleksi digital DISPUSIPDA Jabar.",
      },
    ].map((item, i) => (
      <div
        key={i}
        className="bg-blue-50 border border-blue-200 rounded-xl shadow-md py-10 px-6 hover:shadow-xl transition flex flex-col items-center"
      >
        <img
          src={item.img}
          alt={item.judul}
          className="w-20 h-20 mb-4 object-contain"
        />
        <h3 className="text-blue-950 font-semibold mb-2">{item.judul}</h3>
        <p className="text-gray-700 text-sm">{item.teks}</p>
      </div>
    ))}
  </div>
</section>

{/* === KOLEKSI DIGITAL KAMI === */}
<section className="py-20 bg-white text-center px-6 md:px-16">
  <h2 className="text-3xl font-semibold text-blue-950 mb-10">
    Koleksi Digital Kami
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-center">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="bg-blue-50 border border-blue-200 rounded-xl shadow-md p-5 hover:shadow-xl transition flex flex-col"
      >
        <div className="relative mb-4">
          <img
            src="/images/naskah-kuno.jpg"
            alt="Koleksi Naskah Kuno"
            className="rounded-lg w-full object-cover h-48"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="bg-white/80 hover:bg-white text-blue-900 font-semibold rounded-full p-3">
              ▶
            </button>
          </div>
        </div>
        <h3 className="font-semibold text-blue-950 mb-2">
          Wawacan Lampahing Wali Kaheh
        </h3>
        <p className="text-gray-700 text-sm mb-4 text-justify">
          Koleksi naskah kuno yang berisi kisah perjalanan wali, ditulis dengan
          aksara Arab Pegon dan disimpan dalam format digital untuk pelestarian
          budaya.
        </p>
        <button className="bg-[#3F5E84] hover:bg-blue-950 text-white px-6 py-2 rounded-lg font-medium">
          Lihat Selengkapnya
        </button>
      </div>
    ))}
  </div>
</section>
    </>
  );
}
