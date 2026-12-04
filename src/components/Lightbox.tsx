"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/content/site";

type Props = {
  photos: Photo[];
  index: number | null;
  onChange: (i: number | null) => void;
};

export function Lightbox({ photos, index, onChange }: Props) {
  const open = index !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const dir = useRef(0);

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      dir.current = step;
      onChange((index + step + photos.length) % photos.length);
    },
    [index, onChange, photos.length],
  );
  const close = useCallback(() => onChange(null), [onChange]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.documentElement.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, close]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  const p = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {open && p && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Galeria de fotos"
          tabIndex={-1}
          className="fixed inset-0 z-[70] flex flex-col bg-sea-ink/96 text-paper outline-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-5">
            <p className="text-sm tabular-nums text-paper/75" aria-live="polite">
              {index! + 1} de {photos.length}
              {p.caption && <span className="text-paper"> — {p.caption}</span>}
            </p>
            <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-paper/10" aria-label="Fechar galeria">
              <X strokeWidth={1.6} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 md:px-24">
            <AnimatePresence mode="popLayout" initial={false} custom={dir.current}>
              <motion.img
                key={p.src}
                src={`/images/${p.src}-${p.widths[p.widths.length - 1]}.webp`}
                alt={p.alt}
                width={p.width}
                height={p.height}
                className="max-h-full max-w-full touch-pan-y select-none object-contain"
                draggable={false}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={onDragEnd}
                custom={dir.current}
                initial={{ opacity: 0, x: dir.current * 60, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir.current * -60 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>

            <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-2 grid size-12 place-items-center rounded-full bg-paper/10 backdrop-blur hover:bg-paper/20 md:left-6">
              <ChevronLeft strokeWidth={1.6} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Próxima foto" className="absolute right-2 grid size-12 place-items-center rounded-full bg-paper/10 backdrop-blur hover:bg-paper/20 md:right-6">
              <ChevronRight strokeWidth={1.6} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
