"use client";

import { ArrowRight } from "lucide-react";

type HeroSectionProps = {
  scrollToSection: (sectionId: string) => void;
};

export default function HeroSectionProfil({ scrollToSection }: HeroSectionProps) {
  return (
    <section
      id="profil-hero"
      className="relative min-h-screen flex items-center justify-center"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("/herosectionprofil.jpeg")',
        }}
      />
        {/* Overlay kehitaman dari semua sisi, tengah lebih terang */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          PROFIL</h1>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">PERPUSTAKAAN DEPOSIT
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-90">
          Mengenal lebih dekat lembaga pelestari karya dan arsip daerah.
        </p>
      </div>
    </section>
  );
}
