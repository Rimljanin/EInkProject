"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function DeviceDetail() {
  const params = useParams();
  const router = useRouter();
  const deviceId = params.id as string;
  
  const [images, setImages] = useState<string[]>([]);
  const [device, setDevice] = useState({
    id: deviceId,
    name: `Uređaj ${deviceId}`,
    location: "Učitavanje...",
    status: "online"
  });

  useEffect(() => {
    // Load images from local storage
    if (typeof window !== "undefined") {
      const storedImages = JSON.parse(localStorage.getItem("deviceImages") || "{}");
      if (storedImages[deviceId]) {
        // Use setTimeout to avoid setting state synchronously in effect
        setTimeout(() => {
          setImages(storedImages[deviceId]);
        }, 0);
      }
      
      // Mock device data loading
      // In a real app, this would fetch from an API
      setTimeout(() => {
        setDevice({
          id: deviceId,
          name: `Uređaj ${deviceId}`,
          location: `Stol ${deviceId}`,
          status: "online"
        });
      }, 0);
    }
  }, [deviceId]);

  const handleDeleteImage = (indexToDelete: number) => {
    const newImages = images.filter((_, index) => index !== indexToDelete);
    setImages(newImages);
    
    const storedImages = JSON.parse(localStorage.getItem("deviceImages") || "{}");
    storedImages[deviceId] = newImages;
    localStorage.setItem("deviceImages", JSON.stringify(storedImages));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 antialiased text-slate-800">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/50 bg-white/70 backdrop-blur-xl shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 transition-all hover:bg-slate-50 hover:text-blue-600 shadow-sm"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30 sm:h-10 sm:w-10">
                <svg
                  className="h-5 w-5 text-white sm:h-6 sm:w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold text-slate-800 sm:text-xl">
                E-Ink Manager
              </span>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
                <h1 className="mb-2 text-3xl font-extrabold text-slate-800 sm:text-4xl">
                {device.name}
                </h1>
                <div className="flex items-center gap-3 text-slate-500">
                    <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-medium shadow-sm border border-slate-100">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {device.location}
                    </span>
                    <span
                        className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${
                        device.status === "online"
                            ? "bg-green-100 text-green-700 border border-green-200"
                            : "bg-red-100 text-red-700 border border-red-200"
                        }`}
                    >
                        <span className={`h-2 w-2 rounded-full ${device.status === 'online' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                        {device.status === "online" ? "Online" : "Offline"}
                    </span>
                </div>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-3xl border border-white/60 bg-white/60 p-6 backdrop-blur-xl shadow-xl shadow-blue-900/5 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-indigo-100 p-3 text-indigo-600">
                        <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Sadržaj Uređaja
                    </h2>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-600">
                    {images.length} {images.length === 1 ? 'Slika' : 'Slike/a'}
                </span>
            </div>

            {images.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 rounded-full bg-slate-100 p-6">
                  <svg className="h-10 w-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-700">Nema sadržaja</h3>
                <p className="text-slate-500">Ovaj uređaj trenutno nema učitanih slika.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {images.map((imgSrc, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative aspect-video overflow-hidden rounded-2xl bg-slate-100 shadow-md border border-slate-200"
                  >
                    <Image
                      src={imgSrc}
                      alt={`Slide ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <button
                          onClick={() => handleDeleteImage(index)}
                          className="w-full rounded-xl bg-red-500/90 py-2 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-red-600"
                        >
                          Obriši
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
