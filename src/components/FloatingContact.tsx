"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contactHref, hasWhatsApp } from "@/lib/contact";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.22-.08-.39-.12-.55.13-.17.24-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31c-.22.25-.86.85-.86 2.07 0 1.21.89 2.39 1.01 2.55.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

/**
 * Desktop: botão redondo fixo no canto.
 * Mobile: barra inferior que aparece depois da primeira dobra
 * (o body ganha padding-bottom para ela nunca cobrir conteúdo).
 */
export function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = contactHref();
  const label = hasWhatsApp ? "Conversar pelo WhatsApp" : "Consultar no Airbnb";

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.a
            key="fab"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (abre em nova aba)`}
            className="group fixed bottom-7 right-7 z-40 hidden size-15 place-items-center rounded-full bg-sea text-paper shadow-[0_10px_30px_-8px_rgb(15_42_50/0.55)] transition-colors hover:bg-sea-ink md:grid"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            <WhatsAppGlyph className="size-7" />
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-paper px-4 py-2 text-sm font-medium text-sea opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              {label}
            </span>
          </motion.a>

          <motion.div
            key="bar"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-sea/10 bg-paper/95 px-4 pt-3 backdrop-blur-md md:hidden"
            style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-sea w-full">
              <WhatsAppGlyph className="size-5" />
              {hasWhatsApp ? "Consultar pelo WhatsApp" : "Consultar disponibilidade"}
            </a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
