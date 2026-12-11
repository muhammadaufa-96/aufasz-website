"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; w: number; h: number; alt: string };

/** One project's photos: a large view and a row of thumbnails that swap it. */
export function ProjectGallery({ photos, labels }: { photos: Photo[]; labels: string[] }) {
  const [i, setI] = useState(0);
  const main = photos[i];
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-midnight-2">
        <Image
          key={main.src}
          src={main.src}
          alt={main.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
          className="object-cover"
        />
      </div>
      {photos.length > 1 && (
        <ul className="mt-2 flex gap-2">
          {photos.map((p, n) => (
            <li key={p.src}>
              <button
                type="button"
                onClick={() => setI(n)}
                aria-label={labels[n]}
                aria-pressed={n === i}
                className={`relative block size-12 overflow-hidden rounded-md border-2 ${n === i ? "border-white" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                <Image src={p.src} alt="" fill sizes="48px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
