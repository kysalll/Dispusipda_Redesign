"use client";

import { NavigationMenuDemo } from "@/components/layout/Navbar";
import HeroSectionProfil from "@/components/layout/Herosectionkid";
import { Button } from "@/components/ui/button";
import React from "react"; "react";
import {
  BsDatabaseCheck,
  BsSearchHeart,
  BsClipboard2Data,
  BsBookHalf,
  BsPeople,
  BsFileEarmarkText,
} from "react-icons/bs";
import { FaBalanceScale, FaBookOpen, FaDatabase, FaCloudDownloadAlt } from "react-icons/fa";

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

      {/* === Apa itu KID === */}
      <section id="tentang-kid" className="py-20 bg-white px-6 md:px-16 text-gray-800">
        <h2 className="text-3xl font-semibold text-center text-blue-950 mb-4">
          Apa itu Katalog Induk Daerah?
        </h2>
        <p className="text-2xl font-medium text-center text-blue-950 mb-12">
          Sistem Informasi Bibliografi Terpadu untuk Seluruh Perpustakaan di Jawa Barat
        </p>

        <div className="max-w-5xl mx-auto bg-blue-50 border border-blue-200 rounded-2xl p-8 md:p-10 shadow-md leading-relaxed text-gray-700">
          <p className="mb-4">
            <strong>Katalog Induk Daerah (KID)</strong> adalah sistem yang berfungsi untuk menghimpun, mengelola,
            dan menyajikan informasi bibliografis seluruh karya cetak dan karya rekam yang diterbitkan atau dimiliki
            oleh perpustakaan di suatu daerah.
          </p>
          <p className="mb-4">
            Melalui KID, masyarakat dapat menelusuri koleksi berbagai perpustakaan dalam satu akses digital —
            termasuk perpustakaan umum, perguruan tinggi, dan perpustakaan sekolah di wilayah Provinsi Jawa Barat.
          </p>
          <p className="mb-4">
            KID menjadi salah satu fondasi menuju <strong>Jawa Barat Sadar Baca</strong>, karena seluruh data bibliografi
            yang masuk ke dalam katalog ini menjadi sumber rujukan resmi yang terverifikasi.
          </p>
          <p>
            Dengan adanya KID, masyarakat dapat menikmati keberadaan koleksi yang lebih luas penyebarannya, serta
            mendorong sinergi dan kolaborasi antarperpustakaan dalam pengelolaan, pelestarian, dan diseminasi
            informasi publik di tingkat daerah.
          </p>
        </div>
      </section>

      {/* === Tujuan dan Manfaat === */}
      <section className="py-20 bg-white text-center text-gray-800">
      <h2 className="text-3xl font-semibold text-blue-950 mb-4">
        Tujuan dan Manfaat
      </h2>
      <p className="text-2xl font-medium text-blue-950 mb-12">
        Mengapa Katalog Induk Daerah penting bagi Anda
      </p>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
        {[
          {
            icon: <BsDatabaseCheck className="text-blue-950 text-4xl mb-3" />,
            desc: "Mengintegrasikan data koleksi dari berbagai jenis perpustakaan di wilayah provinsi Jawa Barat.",
          },
          {
            icon: <BsSearchHeart className="text-blue-950 text-4xl mb-3" />,
            desc: "Menjadi sarana temu kembali informasi bibliografis secara cepat, tepat, dan terstandar.",
          },
          {
            icon: <BsClipboard2Data className="text-blue-950 text-4xl mb-3" />,
            desc: "Mendukung pelaksanaan fungsi deposit daerah dalam pengelolaan hasil karya lokal.",
          },
          {
            icon: <BsBookHalf className="text-blue-950 text-4xl mb-3" />,
            desc: "Meningkatkan akses masyarakat terhadap sumber pengetahuan yang tersebar di berbagai lembaga.",
          },
          {
            icon: <BsPeople className="text-blue-950 text-4xl mb-3" />,
            desc: "Memperkuat sinergi antara perpustakaan daerah, kabupaten/kota, dan Perpustakaan Nasional RI.",
          },
          {
            icon: <BsFileEarmarkText className="text-blue-950 text-4xl mb-3" />,
            desc: "Mendukung pelestarian koleksi digital daerah agar tetap dapat diakses generasi berikutnya.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-blue-50 border border-blue-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center min-h-[160px]"
          >
            {item.icon}
            <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
          </div>
        ))}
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

{/* === Alur Kerja KID === */}
<section className="py-20 bg-white text-center text-gray-800">
      <h2 className="text-3xl font-semibold text-blue-950 mb-10">
        Alur Kerja KID
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {[
          {
            icon: <FaBookOpen className="text-xl text-white" />,
            title: "Pendataan Bibliografis",
            desc: "Didata secara bibliografis dengan standar katalogisasi yang baku.",
          },
          {
            icon: <FaDatabase className="text-xl text-white" />,
            title: "Pengelolaan Database",
            desc: "Menggunakan scanner resolusi tinggi untuk menghasilkan gambar digital berkualitas premium.",
          },
          {
            icon: <FaCloudDownloadAlt className="text-xl text-white" />,
            title: "Akses Digital",
            desc: "Menyimpan hasil digital dalam sistem penyimpanan aman dengan backup terdistribusi.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="relative bg-blue-50 border border-blue-200 rounded-xl shadow hover:shadow-lg transition p-8"
          >
            {/* Ikon di atas judul */}
            <div className="flex justify-center mb-5">
              <div className="bg-blue-950 w-10 h-10 flex items-center justify-center rounded-full shadow-md">
                {item.icon}
              </div>
            </div>

            <h3 className="text-lg font-semibold text-blue-950 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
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
          alt={`KID ${i}`}
          className="w-56 mb-6 rounded-xl"
        />
        <h3 className="text-lg font-semibold text-blue-950 mb-2">
          Katalog Induk Daerah Jawa Barat
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Wawasan Lengkap Wilayah Kebah
        </p>
        <Button className="bg-[#3F5E84] hover:bg-blue-950 text-white px-6 py-2 rounded-lg font-medium">
          Lihat Selengkapnya
        </Button>
      </div>
    ))}
  </div>
</section>
    </>
  );
}
