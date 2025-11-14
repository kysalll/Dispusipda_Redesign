"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  // Fungsi untuk scroll ke section "tentang"
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/herosectionhome.jpeg")',
        }}
      />

      {/* Overlay kehitaman dari semua sisi, tengah lebih terang */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          PERPUSTAKAAN DEPOSIT <br />
        </h1>
        <p className="text-lg md:text-2xl mb-8 leading-relaxed opacity-90">
          Pusat Pelestarian, Pengelolaan, dan Akses Karya Deposit Daerah
        </p>

        {/* Tombol Selengkapnya buka halaman profil */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/profil"
            className="bg-white text-blue-900 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2"
          >
            Selengkapnya! <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white cursor-pointer animate-bounce"
        onClick={() => scrollToSection("tentang")}
      >
        <ChevronDown size={32} />
      </div>
    </section>
  );
}
