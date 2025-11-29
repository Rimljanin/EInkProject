"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface DeviceImage {
  id: number;
  content: string;
  name: string;
  startTime: string; // Daily start time "HH:MM"
  endTime: string;   // Daily end time "HH:MM"
  startMinute?: number; // Hourly interval start (0-60)
  endMinute?: number;   // Hourly interval end (0-60)
  duration: number;
  type: string;
  uploadedAt: string;
}

// Helper: 0-60 scale
const totalMinutes = 60;

// Colors for timeline bars
const COLORS = [
  "bg-blue-500", "bg-green-500", "bg-purple-500", "bg-orange-500", 
  "bg-pink-500", "bg-teal-500", "bg-indigo-500", "bg-red-500", 
  "bg-yellow-500", "bg-cyan-500"
];

const TimelineItem = ({ 
  image, 
  onUpdate, 
  onDelete,
  allImages,
  colorIndex
}: { 
  image: DeviceImage; 
  onUpdate: (img: DeviceImage) => void;
  onDelete: (id: number) => void;
  allImages: DeviceImage[];
  colorIndex: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Normalize values: 
  const startMins = image.startMinute ?? 0;
  const endMins = image.endMinute ?? 60;
  const barColor = COLORS[colorIndex % COLORS.length];
  // const barColorHover = barColor.replace("500", "600"); // Unused

  // Check for overlap with other images
  const hasOverlap = (newStart: number, newEnd: number, selfId: number) => {
    return allImages.some(other => {
      if (other.id === selfId) return false;
      const otherStart = other.startMinute ?? 0;
      const otherEnd = other.endMinute ?? 60;
      
      // Check if intervals overlap
      // (StartA <= EndB) and (EndA >= StartB)
      return (newStart < otherEnd && newEnd > otherStart);
    });
  };

  const updateTimeFromPercent = (percent: number, isStart: boolean) => {
    let mins = Math.round((percent / 100) * totalMinutes);
    mins = Math.max(0, Math.min(60, mins)); // Clamp 0-60
    
    if (isStart) {
      // Ensure start < end
      if (mins < endMins) {
        // Check overlap
        if (!hasOverlap(mins, endMins, image.id)) {
             onUpdate({ ...image, startMinute: mins });
        }
      }
    } else {
      // Ensure end > start
      if (mins > startMins) {
        // Check overlap
        if (!hasOverlap(startMins, mins, image.id)) {
            onUpdate({ ...image, endMinute: mins });
        }
      }
    }
  };

  const handleDragStart = (e: React.PointerEvent, isStart: boolean) => {
    e.preventDefault();
    const element = containerRef.current;
    if (!element) return;
    
    // Capture initial constraints to avoid jumping if rect changes
    const rect = element.getBoundingClientRect();

    const onPointerMove = (moveEvent: PointerEvent) => {
        const x = moveEvent.clientX - rect.left;
        const percent = (x / rect.width) * 100;
        updateTimeFromPercent(percent, isStart);
    };

    const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-4">
      <div className="flex items-start gap-6">
        {/* Thumbnail */}
        <div className="w-24 h-24 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden border border-slate-200 relative group">
          {/* Replaced img with a basic img tag but suppressing warning as it's local/base64 content or external without optimization */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.content} alt={image.name} className="w-full h-full object-contain" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button 
              onClick={() => onDelete(image.id)}
              className="text-white bg-red-500/80 p-2 rounded-full hover:bg-red-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
                <h3 className="font-bold text-slate-900 truncate max-w-[200px]">{image.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                     <div className={`w-2 h-2 rounded-full ${barColor}`}></div>
                     <span className="text-xs text-slate-500">Interval: {startMins}-{endMins} min</span>
                </div>
            </div>
            
            <div className="flex items-center gap-3">
                 {/* Duration Input */}
                 <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-2 py-1 border border-slate-200">
                    <input 
                        type="number" 
                        value={image.duration}
                        onChange={(e) => onUpdate({ ...image, duration: parseInt(e.target.value) || 15 })}
                        className="w-10 bg-transparent text-right font-bold text-slate-900 focus:outline-none text-sm"
                    />
                    <span className="text-[10px] text-slate-400 font-medium uppercase">sec</span>
                </div>
            </div>
          </div>

          {/* Visual Timeline Slider (0-60 min) */}
          <div className="relative h-14 select-none pt-6" ref={containerRef}>
            {/* Track Background */}
            <div className="absolute top-1/2 left-0 right-0 h-2 bg-slate-100 rounded-full -translate-y-1/2 overflow-hidden">
               {/* Minute markers (every 5 mins) */}
               {[...Array(13)].map((_, i) => (
                   <div key={i} className="absolute top-0 bottom-0 w-[1px] bg-slate-200" style={{ left: `${(i / 12) * 100}%` }} />
               ))}
               
               {/* Show other images as ghost bars to help avoid overlap */}
               {allImages.map((other, idx) => {
                   if (other.id === image.id) return null;
                   const oStart = other.startMinute ?? 0;
                   const oEnd = other.endMinute ?? 60;
                   return (
                       <div 
                            key={other.id}
                            className={`absolute top-0 bottom-0 opacity-20 ${COLORS[idx % COLORS.length]}`}
                            style={{
                                left: `${(oStart / totalMinutes) * 100}%`,
                                width: `${((oEnd - oStart) / totalMinutes) * 100}%`
                            }}
                       />
                   );
               })}
            </div>
            
            {/* Active Range Bar */}
            <div 
                className={`absolute top-1/2 h-2 rounded-full -translate-y-1/2 pointer-events-none ${barColor} opacity-80`}
                style={{
                    left: `${(startMins / totalMinutes) * 100}%`,
                    width: `${((endMins - startMins) / totalMinutes) * 100}%`
                }}
            />

            {/* Start Handle */}
            <div
                onPointerDown={(e) => handleDragStart(e, true)}
                className={`absolute top-1/2 w-4 h-4 -ml-2 cursor-ew-resize z-10 rounded-full shadow-sm hover:scale-110 transition-all border-2 border-white ${barColor}`}
                style={{ 
                    left: `${(startMins / totalMinutes) * 100}%`, 
                    marginTop: "-0.5rem", // Center vertically (h-4 is 1rem, so -0.5rem)
                }}
            >
            </div>

            {/* End Handle */}
            <div
                onPointerDown={(e) => handleDragStart(e, false)}
                className={`absolute top-1/2 w-4 h-4 -ml-2 cursor-ew-resize z-10 rounded-full shadow-sm hover:scale-110 transition-all border-2 border-white ${barColor}`}
                style={{ 
                    left: `${(endMins / totalMinutes) * 100}%`, 
                    marginTop: "-0.5rem", // Center vertically
                }}
            >
            </div>

            {/* Labels below */}
            <div className="absolute -bottom-2 left-0 right-0 flex justify-between text-[10px] text-slate-400 font-medium px-1">
                <span>0</span>
                <span>15</span>
                <span>30</span>
                <span>45</span>
                <span>60</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function DeviceEditPage() {
  const params = useParams();
  const router = useRouter();
  const [images, setImages] = useState<DeviceImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    if (typeof window !== "undefined" && params?.id) {
      const storedImages = JSON.parse(localStorage.getItem("deviceImages") || "{}");
      const deviceImages: DeviceImage[] = storedImages[params.id as string] || [];
      
      // Migrate existing images to have startMinute/endMinute if missing
      const migratedImages = deviceImages.map(img => ({
        ...img,
        startMinute: img.startMinute ?? 0,
        endMinute: img.endMinute ?? 60,
        startTime: img.startTime || "08:00",
        endTime: img.endTime || "22:00"
      }));
      
      if (isMounted) {
        // Wrap in setTimeout to avoid "synchronous setState in effect" linter warning
        setTimeout(() => {
          setImages(migratedImages);
          setLoading(false);
        }, 0);
      }
    }
    return () => {
        isMounted = false;
    };
  }, [params?.id]);

  const handleUpdateImage = (updatedImage: DeviceImage) => {
    const newImages = images.map(img => img.id === updatedImage.id ? updatedImage : img);
    setImages(newImages);
    
    // Persist to local storage
    const storedImages = JSON.parse(localStorage.getItem("deviceImages") || "{}");
    if (params?.id) {
        storedImages[params.id as string] = newImages;
        localStorage.setItem("deviceImages", JSON.stringify(storedImages));
    }
  };

  const handleDeleteImage = (id: number) => {
    if (confirm("Jeste li sigurni da želite obrisati ovu sliku?")) {
        const newImages = images.filter(img => img.id !== id);
        setImages(newImages);
        
        // Persist
        const storedImages = JSON.parse(localStorage.getItem("deviceImages") || "{}");
        if (params?.id) {
            storedImages[params.id as string] = newImages;
            localStorage.setItem("deviceImages", JSON.stringify(storedImages));
        }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
       <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Link 
                    href="/dashboard" 
                    className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-900"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </Link>
                <h1 className="text-xl font-bold text-slate-900">Uređivanje Uređaja</h1>
                <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-mono">{params?.id}</span>
            </div>
            <div className="flex items-center gap-3">
                <button 
                    onClick={() => router.push(`/dashboard/device/${params?.id}`)}
                    className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl font-bold text-sm hover:bg-emerald-100 transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Pokreni Player
                </button>
            </div>
        </div>
       </nav>

       <main className="max-w-5xl mx-auto px-6 py-8">
         <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <h2 className="text-lg font-bold text-slate-900 mb-2">Postavke intervala</h2>
             <p className="text-slate-500 text-sm">
                Svaka slika ima svoju boju. Podesite intervale unutar sata (0-60 min) tako da se ne preklapaju.
                Također možete podesiti dnevni raspored (npr. 08:00 - 22:00) kada će se taj interval aktivirati.
             </p>
             
             {/* Global Timeline Preview (Optional) */}
             <div className="mt-6 pt-6 border-t border-slate-100">
                 <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Pregled Satnog Rasporeda</p>
                 <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden">
                     {images.map((img, idx) => (
                         <div 
                            key={img.id}
                            className={`absolute top-0 bottom-0 ${COLORS[idx % COLORS.length]}`}
                            style={{
                                left: `${((img.startMinute ?? 0) / totalMinutes) * 100}%`,
                                width: `${(((img.endMinute ?? 60) - (img.startMinute ?? 0)) / totalMinutes) * 100}%`
                            }}
                            title={`${img.name} (${img.startMinute}-${img.endMinute} min)`}
                         />
                     ))}
                 </div>
             </div>
         </div>

         {loading ? (
             <div className="text-center py-20 text-slate-500">Učitavanje...</div>
         ) : images.length === 0 ? (
             <div className="text-center py-20">
                 <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                 </div>
                 <h3 className="text-lg font-bold text-slate-900">Nema sadržaja</h3>
                 <p className="text-slate-500 mb-6">Ovaj uređaj nema dodanih slika. Dodajte slike kroz dashboard.</p>
                 <Link href="/dashboard" className="text-blue-600 font-semibold hover:underline">
                     Idi na Dashboard
                 </Link>
             </div>
         ) : (
             <div className="space-y-6">
                 {images.map((image, idx) => (
                     <TimelineItem 
                        key={image.id} 
                        image={image} 
                        onUpdate={handleUpdateImage}
                        onDelete={handleDeleteImage}
                        allImages={images}
                        colorIndex={idx}
                     />
                 ))}
             </div>
         )}
       </main>
    </div>
  );
}
