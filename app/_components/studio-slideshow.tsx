'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Photo = { image: string; alt: string };

const INTERVAL_MS = 3000;

// The studio photos stacked in one frame, fading from one to the next. It pauses while the
// pointer or focus is on it, and does not advance on its own when reduced motion is set.
export function StudioSlideshow({ photos }: { photos: Photo[] }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), INTERVAL_MS);
        return () => window.clearInterval(id);
    }, [paused, photos.length]);

    return (
        <div
            className="flex flex-col items-center gap-4"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <div className="w-full rounded-[4px] bg-paper p-2.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] sm:p-3.5">
                <div className="relative aspect-[1107/1514] overflow-hidden bg-parchment">
                    {photos.map((p, i) => (
                        <Image
                            key={p.image}
                            src={p.image}
                            alt={p.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 480px"
                            aria-hidden={i !== index || undefined}
                            className={`object-cover transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`}
                        />
                    ))}
                </div>
            </div>
            <div className="flex gap-2">
                {photos.map((p, i) => (
                    <button
                        key={p.image}
                        type="button"
                        aria-label={`스튜디오 사진 ${i + 1}번 보기`}
                        aria-current={i === index || undefined}
                        onClick={() => setIndex(i)}
                        className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                            i === index ? 'w-6 bg-champagne' : 'w-2 bg-white/40 hover:bg-white/70'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}
