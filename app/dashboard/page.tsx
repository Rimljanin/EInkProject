"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Select } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/modal";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

interface Device {
  id: string;
  name: string;
  location: string;
  status: "online" | "offline";
}

export default function Dashboard() {
  const router = useRouter();
  const [selectedDevice, setSelectedDevice] = useState<string>("");
  const [deviceName, setDeviceName] = useState("");
  const [ipAddress, setIpAddress] = useState("");
  const [port, setPort] = useState("");
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("22:00");
  const [startMinute, setStartMinute] = useState(0);
  const [endMinute, setEndMinute] = useState(60);
  const [duration, setDuration] = useState("15");
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [devices, setDevices] = useState<Device[]>([
    { id: "1", name: "Uređaj 1", location: "Stol 1", status: "online" },
    { id: "2", name: "Uređaj 2", location: "Stol 2", status: "offline" },
    { id: "3", name: "Uređaj 3", location: "Stol 3", status: "online" },
  ]);

  // Modal state
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: "success" | "error";
  }>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  // Initialize local storage for images if not exists
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedImages = localStorage.getItem("deviceImages");
      if (!storedImages) {
        localStorage.setItem("deviceImages", JSON.stringify({}));
      }
    }
  }, []);

  const deviceOptions = devices.map((device) => ({
    value: device.id,
    label: `${device.name} - ${device.location}`,
  }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedFiles(e.target.files);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDevice = {
      id: String(devices.length + 1),
      name: deviceName,
      location: `IP: ${ipAddress}`,
      status: "online" as const,
    };
    setDevices([...devices, newDevice]);
    setDeviceName("");
    setIpAddress("");
    setPort("");
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDevice && selectedFiles) {
      const filePromises = Array.from(selectedFiles).map((file) => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      });

      try {
        const base64Files = await Promise.all(filePromises);
        
        // Create image objects with configuration
        const newImages = base64Files.map((base64, index) => ({
          id: Date.now() + index, // Simple ID generation
          content: base64,
          name: selectedFiles[index].name,
          startTime,
          endTime,
          startMinute,
          endMinute,
          duration: parseInt(duration) || 15,
          type: 'image',
          uploadedAt: new Date().toISOString()
        }));

        // Save to localStorage
        const storedImages = JSON.parse(localStorage.getItem("deviceImages") || "{}");
        const currentDeviceImages = storedImages[selectedDevice] || [];
        storedImages[selectedDevice] = [...currentDeviceImages, ...newImages];
        localStorage.setItem("deviceImages", JSON.stringify(storedImages));

        setModalConfig({
          isOpen: true,
          title: "Uspješno!",
          message: "Slike su uspješno spremljene na odabrani uređaj.",
          type: "success",
        });

        setSelectedFiles(null);
        // Reset file input
        const fileInput = document.getElementById("file-upload") as HTMLInputElement;
        if (fileInput) fileInput.value = "";
      } catch (error) {
        console.error("Error reading files:", error);
        setModalConfig({
          isOpen: true,
          title: "Greška",
          message: "Došlo je do greške pri učitavanju slika. Molimo pokušajte ponovno.",
          type: "error",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/50 antialiased text-slate-900 font-sans">
      <Modal
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
        title={modalConfig.title}
        type={modalConfig.type}
      >
        <p className="text-slate-600">{modalConfig.message}</p>
      </Modal>

      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-105">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              E-Ink Manager
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-white border border-slate-200 px-4 py-1.5 shadow-sm">
              <div className="relative h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </div>
              <span className="text-sm font-semibold text-slate-700">
                Korisnik
              </span>
            </div>
            <button className="rounded-full bg-slate-900 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-slate-900/20 transition-all hover:bg-slate-800 hover:shadow-xl hover:-translate-y-0.5">
              Odjava
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">
            Kontrolna Ploča
          </h1>
          <p className="text-lg text-slate-500">
            Upravljajte vašim uređajima i sadržajem na jednom mjestu.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12 mb-16">
          {/* Add Device Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/50 border border-white/50 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Novi Uređaj</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 ml-1">Naziv</label>
                  <input
                    type="text"
                    value={deviceName}
                    onChange={(e) => setDeviceName(e.target.value)}
                    placeholder="npr. Stol 1"
                    required
                    className="w-full rounded-xl border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-blue-500/20 transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600 ml-1">IP Adresa</label>
                    <input
                      type="text"
                      value={ipAddress}
                      onChange={(e) => setIpAddress(e.target.value)}
                      placeholder="192.168.1.100"
                      required
                      className="w-full rounded-xl border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600 ml-1">Port</label>
                    <input
                      type="text"
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                      placeholder="8080"
                      required
                      className="w-full rounded-xl border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
                >
                  Dodaj Uređaj
                </button>
              </form>
            </div>
          </motion.div>

          {/* Upload Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/50 border border-white/50 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Upload Sadržaja</h2>
              </div>

              <form onSubmit={handleUpload} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 ml-1">Odaberi Uređaj</label>
                  <Select
                    value={selectedDevice}
                    onChange={setSelectedDevice}
                    options={deviceOptions}
                    placeholder="Odaberi uređaj..."
                  className="bg-slate-50/50"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 ml-1">Dnevni Raspored (Od - Do)</label>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full rounded-xl border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500/20 transition-all"
                    />
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full rounded-xl border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500/20 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 ml-1">Interval unutar svakog sata (0-60 min)</label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                        <input
                          type="number"
                          min="0"
                          max="60"
                          value={startMinute}
                          onChange={(e) => setStartMinute(parseInt(e.target.value) || 0)}
                          className="w-full rounded-xl border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500/20 transition-all pl-16"
                        />
                        <span className="absolute left-4 top-3.5 text-slate-400 text-sm">Min:</span>
                    </div>
                    <div className="relative">
                        <input
                          type="number"
                          min="0"
                          max="60"
                          value={endMinute}
                          onChange={(e) => setEndMinute(parseInt(e.target.value) || 60)}
                          className="w-full rounded-xl border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500/20 transition-all pl-16"
                        />
                        <span className="absolute left-4 top-3.5 text-slate-400 text-sm">Max:</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 px-1">
                    Npr. 0-15 znači da će se prikazivati prvih 15 minuta svakog sata unutar dnevnog rasporeda.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 ml-1">Trajanje (sekunde)</label>
                  <input
                    type="number"
                    min="1"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="npr. 15"
                    className="w-full rounded-xl border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500/20 transition-all"
                  />
                  <p className="text-xs text-slate-400 px-1">
                    Vrijeme koliko će se slika prikazivati prije promjene na sljedeću
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 ml-1">Datoteke</label>
                  <div className="relative group">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="flex flex-col items-center justify-center w-full h-40 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/30 hover:bg-slate-50 hover:border-emerald-400 transition-all cursor-pointer group"
                    >
                      <div className="h-10 w-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:text-emerald-500 transition-all duration-300 mb-3">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-slate-600">Kliknite za odabir slika</span>
                      <span className="text-xs text-slate-400 mt-1">PNG, JPG do 10MB</span>
                    </label>
                  </div>
                  
                  {selectedFiles && selectedFiles.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 grid gap-2">
                      {Array.from(selectedFiles).map((file, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                           <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-emerald-500 text-xs font-bold">IMG</div>
                           <span className="text-sm font-medium text-slate-700 flex-1 truncate">{file.name}</span>
                           <span className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!selectedDevice || !selectedFiles}
                  className="w-full rounded-xl bg-slate-900 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Upload Slike
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Devices Grid using Bento Grid Style */}
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
        >
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Aktivni Uređaji</h2>
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold">
                    {devices.length} Uređaja
                </span>
            </div>
            
            <BentoGrid className="max-w-full">
                {devices.map((device, i) => (
                    <BentoGridItem
                        key={device.id}
                        onClick={() => router.push(`/dashboard/device/${device.id}/edit`)}
                        title={
                            <span className="text-lg font-bold text-slate-900">{device.name}</span>
                        }
                        description={
                            <span className="text-slate-500 font-medium">{device.location}</span>
                        }
                        header={
                            <div className="flex items-center justify-between w-full">
                                <div className={`h-2 w-2 rounded-full ${device.status === 'online' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`} />
                                <span className={`text-xs font-bold px-2 py-1 rounded-md ${device.status === 'online' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                    {device.status === "online" ? "ONLINE" : "OFFLINE"}
                                </span>
                            </div>
                        }
                        icon={
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4 text-slate-500 group-hover/bento:text-blue-600 transition-colors">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                        }
                        className={i === 3 || i === 6 ? "md:col-span-2" : ""}
                    />
                ))}
            </BentoGrid>
        </motion.div>
      </main>
    </div>
  );
}
