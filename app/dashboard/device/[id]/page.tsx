"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface DeviceImage {
  id: number;
  content: string;
  name: string;
  startTime: string; // Daily Start Time (e.g. 08:00)
  endTime: string;   // Daily End Time (e.g. 22:00)
  startMinute?: number; // Hourly interval start (0-60)
  endMinute?: number;   // Hourly interval end (0-60)
  duration: number;
  type: string;
  uploadedAt: string;
}

export default function DevicePage() {
  const params = useParams();
  const router = useRouter();
  const [images, setImages] = useState<DeviceImage[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [activeImage, setActiveImage] = useState<DeviceImage | null>(null);
  const [status, setStatus] = useState<string>("Inicijalizacija...");
  const [debugMinute, setDebugMinute] = useState<number>(0);

  // Load images
  useEffect(() => {
    let isMounted = true;
    if (typeof window !== "undefined" && params?.id) {
      const storedImages = JSON.parse(localStorage.getItem("deviceImages") || "{}");
      const deviceImages: DeviceImage[] = storedImages[params.id as string] || [];
      
      // Normalize images
      const migratedImages = deviceImages.map(img => ({
        ...img,
        startMinute: img.startMinute ?? 0,
        endMinute: img.endMinute ?? 60,
        // Ensure backward compatibility with daily range if needed, though we now set it explicitly in upload
        startTime: img.startTime || "00:00", 
        endTime: img.endTime || "23:59"
      }));

      if (isMounted) {
        setTimeout(() => {
           setImages(migratedImages);
        }, 0);
      }
    }
    return () => {
        isMounted = false;
    };
  }, [params?.id]);

  // Rotation logic
  useEffect(() => {
    if (images.length === 0) {
      // Defer status update to avoid synchronous setState warning if caused by image change
      const timer = setTimeout(() => {
         setStatus("Nema učitanog sadržaja");
         setActiveImage(null);
      }, 0);
      return () => clearTimeout(timer);
    }

    const checkScheduleAndRotate = () => {
      const now = new Date();
      const currentMinute = now.getMinutes();
      const currentHour = now.getHours();
      const currentTimeVal = currentHour * 60 + currentMinute; // Current time in minutes from midnight
      
      setDebugMinute(currentMinute);

      // Filter images that are currently valid based on BOTH daily schedule AND minute schedule
      const scheduledImages = images.filter((img) => {
        // 1. Check Daily Schedule (HH:MM)
        if (img.startTime && img.endTime) {
            const [startH, startM] = img.startTime.split(":").map(Number);
            const [endH, endM] = img.endTime.split(":").map(Number);
            const startTimeVal = startH * 60 + startM;
            const endTimeVal = endH * 60 + endM;

            // Standard range (08:00 - 22:00)
            if (startTimeVal <= endTimeVal) {
                if (currentTimeVal < startTimeVal || currentTimeVal > endTimeVal) {
                    return false;
                }
            } else {
                // Overnight range (22:00 - 06:00)
                if (currentTimeVal < startTimeVal && currentTimeVal > endTimeVal) {
                    return false;
                }
            }
        }

        // 2. Check Hourly Interval (0-60 min)
        const start = img.startMinute ?? 0;
        const end = img.endMinute ?? 60;
        
        if (end < start) {
             return currentMinute >= start || currentMinute < end;
        }
        return currentMinute >= start && currentMinute < end;
      });

      if (scheduledImages.length === 0) {
        setStatus("Nema aktivnog sadržaja za trenutno vrijeme");
        setActiveImage(null);
        return;
      }

      // Ensure we're cycling through scheduled images correctly
      const nextIndex = currentImageIndex % scheduledImages.length;
      setStatus(`Prikazujem: ${scheduledImages[nextIndex].name}`);
      setActiveImage(scheduledImages[nextIndex]);
    };

    // Initial check
    checkScheduleAndRotate();

    // Set up rotation interval based on current image duration
    const currentDuration = activeImage?.duration || 15;
    
    const intervalId = setInterval(() => {
       // Increment effectively
       setCurrentImageIndex((prev) => prev + 1);
    }, currentDuration * 1000);

    // Also check schedule every minute to handle minute boundaries
    const scheduleCheckInterval = setInterval(checkScheduleAndRotate, 10000); // Check every 10s if minute changed

    return () => {
        clearInterval(intervalId);
        clearInterval(scheduleCheckInterval);
    };
  }, [images, currentImageIndex, activeImage?.duration]);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Navigation Overlay (visible on hover) */}
      <div className="absolute top-0 left-0 right-0 z-50 opacity-0 hover:opacity-100 transition-opacity duration-300 p-4 bg-gradient-to-b from-black/80 to-transparent">
        <button
          onClick={() => router.push("/dashboard")}
          className="inline-flex items-center gap-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm transition-all"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Natrag na Dashboard
        </button>
      </div>

      {/* Status Overlay (for debugging/info) */}
      {(!activeImage || images.length === 0) && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 text-white z-40">
          <div className="text-center space-y-4 max-w-md px-6">
            <div className="inline-block animate-pulse text-emerald-500">
              <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-zinc-200">{status}</h2>
            <div className="bg-zinc-800 p-4 rounded-xl text-left text-sm space-y-2 border border-zinc-700">
                <p className="text-zinc-400 font-mono">ID Uređaja: <span className="text-emerald-400">{params?.id}</span></p>
                <p className="text-zinc-400 font-mono">Ukupno Slika: <span className="text-white">{images.length}</span></p>
                <p className="text-zinc-400 font-mono">Trenutna Minuta: <span className="text-yellow-400 font-bold">{debugMinute}</span></p>
                <p className="text-zinc-500 text-xs italic mt-2">Provjera: Dnevni raspored + Interval unutar sata</p>
            </div>
          </div>
        </div>
      )}

      {/* Image Display */}
      <AnimatePresence mode="wait">
        {activeImage && (
          <motion.div
            key={`${activeImage.id}-${currentImageIndex}`} // Key change triggers animation
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center bg-black"
          >
            {/* Replaced img with a basic img tag but suppressing warning as it's local/base64 content or external without optimization */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage.content}
              alt={activeImage.name}
              className="max-w-full max-h-full object-contain w-full h-full"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
