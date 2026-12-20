'use client';

/* Rev 9 — the part itself, not a particle model.
   A slow ken-burns zoom on the studio photo, with the drawn glyph plate as the
   fallback while the image loads or if a product has no photo yet. */

import { useState } from 'react';
import type { Product } from '@/lib/data';
import { CatGlyph } from '@/components/ui';
import { catSignal } from '@/lib/signal';

export function PhotoPlate({ product, label, className = '', cover = false }: { product: Product; label: string; className?: string; cover?: boolean }) {
  const [failed, setFailed] = useState(false);
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const src = product.photo ? `${base}${product.photo}` : null;
  const sig = catSignal(product.category);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={label}
          decoding="async"
          draggable={false}
          onError={() => setFailed(true)}
          className={`part-photo-in absolute inset-0 h-full w-full ${cover ? 'object-cover' : 'object-contain'}`}
        />
      ) : (
        <div className={`absolute inset-0 grid place-items-center bg-surface-2 text-ink-3`}>
          <span className={`sig-plate sig-plate-${sig} grid h-[38%] max-h-[140px] w-[38%] max-w-[140px] min-h-[64px] min-w-[64px] place-items-center rounded-(--r-md)`}>
            <CatGlyph cat={product.category} size={52} />
          </span>
        </div>
      )}
    </div>
  );
}
