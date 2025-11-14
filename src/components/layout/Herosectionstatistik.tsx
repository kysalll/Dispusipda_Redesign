"use client";

import { ArrowRight } from "lucide-react";

type HeroSectionProps = {
  scrollToSection: (sectionId: string) => void;
};

export default function HeroSectionProfil({ scrollToSection }: HeroSectionProps) {
  return (
    <section
      id="profil-hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("/herosectionstatistik.jpeg")',
        }}
      />

      {/* Overlay kehitaman dari semua sisi, tengah lebih terang */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          STATISTIK KOLEKSI
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-90">
          Data dan Visualisasi Koleksi Deposit Daerah - Menampilkan Perkembangan Koleksi Karya Cetak dan Karya Rekam
        </p>
      </div>
    </section>
  );
}
