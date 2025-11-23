"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/moving-border";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const features = [
    {
      title: "Brzo Ažuriranje",
      description:
        "Promijenite cijene i reklame u stvarnom vremenu na svim uređajima istovremeno.",
      icon: (
        <div className="inline-flex rounded-2xl bg-blue-100 p-4 text-blue-600 shadow-sm">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      ),
    },
    {
      title: "Pouzdano Rješenje",
      description:
        "E-ink tehnologija osigurava savršenu vidljivost i nizak utrošak energije. Idealno za 24/7 rad.",
      icon: (
        <div className="inline-flex rounded-2xl bg-emerald-100 p-4 text-emerald-600 shadow-sm">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
      ),
    },
    {
      title: "Jednostavno Upravljanje",
      description:
        "Intuitivno sučelje omogućuje dodavanje uređaja i upload sadržaja u samo nekoliko klikova.",
      icon: (
        <div className="inline-flex rounded-2xl bg-purple-100 p-4 text-purple-600 shadow-sm">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-blue-50/50 to-indigo-50/50 antialiased text-slate-800">
      
      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 cursor-zoom-out"
          >
            <motion.img
              layoutId={selectedImage}
              src={selectedImage}
              alt="Enlarged view"
              className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/50 bg-white/80 backdrop-blur-2xl shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              E-Ink Manager
            </span>
          </Link>
          <Link
            href="/login"
            className="group relative overflow-hidden rounded-full bg-slate-900 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-slate-900/20 transition-all hover:scale-105 hover:shadow-xl hover:shadow-slate-900/30"
          >
            <span className="relative z-10">Prijava</span>
          </Link>
        </div>
      </nav>

      <main className="relative z-10">
        <div className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex min-h-[60vh] flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 backdrop-blur-sm px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
              </span>
              Digitalno Upravljanje Sadržajem
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-8 max-w-5xl bg-gradient-to-b from-slate-900 to-slate-700 bg-clip-text text-6xl font-extrabold leading-[1.1] text-transparent sm:text-7xl md:text-8xl tracking-tight"
            >
              Modernizirajte Vaš Kafić sa E-Ink Tehnologijom
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mb-12 max-w-2xl px-4 text-xl text-slate-600 leading-relaxed font-medium"
            >
              Centralizirano upravljanje digitalnim reklamama i cjenicima. 
              Jednostavnost, brzina i elegancija u jednom rješenju.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex w-full flex-col items-center justify-center gap-6 px-4 sm:flex-row"
            >
              <Link href="/login">
                <Button
                  borderRadius="1.5rem"
                  className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800 font-bold text-lg"
                >
                  Započni Sada
                </Button>
              </Link>
              <button className="text-lg font-semibold text-slate-600 hover:text-slate-900 transition-colors px-6 py-3 rounded-full hover:bg-slate-100">
                Saznaj Više →
              </button>
            </motion.div>
          </motion.div>

          {/* Features - Bento Grid Style */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-32 grid gap-6 md:grid-cols-3"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/40 bg-white/60 p-8 shadow-2xl shadow-slate-200/40 backdrop-blur-xl transition-all hover:border-blue-200/50 hover:shadow-blue-500/10"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="mb-3 text-2xl font-bold text-slate-900 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* How it works - Apple Style Steps */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-40"
          >
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl tracking-tight mb-4">
                Jednostavno kao 1-2-3
              </h2>
              <p className="text-xl text-slate-500">
                Postavljanje traje manje od 5 minuta
              </p>
            </div>

            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent -translate-y-1/2 hidden md:block" />
              
              <div className="grid gap-12 md:grid-cols-3 relative z-10">
                {[
                  { title: "Povežite", desc: "Unesite IP adresu uređaja" },
                  { title: "Uploadajte", desc: "Odaberite željeni sadržaj" },
                  { title: "Upravljajte", desc: "Pratite status u realnom vremenu" }
                ].map((step, i) => (
                  <div key={i} className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-white border-4 border-blue-50 shadow-xl flex items-center justify-center text-2xl font-bold text-blue-600 mb-6 relative z-10">
                      {i + 1}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-slate-500">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Gallery Section - Lightbox Enabled */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-40 mb-20"
          >
            <div className="mb-16 text-center">
              <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl tracking-tight mb-6">
                Primjeri iz Prakse
              </h2>
              <p className="text-xl text-slate-500">
                Pogledajte kako naši korisnici koriste E-Ink Manager
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 px-4">
              {[
                "/kaficislikeuredaj.png",
                "/kaficislikeuredaj1.png",
                "/kaficislikeuredaj2.png",
                "/kaficislikeuredaj3.png"
              ].map((img, idx) => (
                <motion.div
                  key={idx}
                  layoutId={img}
                  onClick={() => setSelectedImage(img)}
                  whileHover={{ scale: 1.03, y: -10 }}
                  className="group cursor-zoom-in relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-200/60 border border-white/20"
                >
                  <motion.img
                    src={img}
                    alt={`Promo ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
                  <div className="absolute bottom-4 right-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <div className="bg-white/90 backdrop-blur-md rounded-full p-3 shadow-lg text-slate-900">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-slate-200 bg-white/50 py-12 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm font-medium text-slate-400 sm:px-6">
          <p>&copy; 2025 E-Ink Manager. Designed with precision.</p>
        </div>
      </footer>
    </div>
  );
}
