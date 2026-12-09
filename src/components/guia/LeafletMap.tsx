"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { categoryLabels, type Place, type Restaurant } from "@/content/guia";
import { fmtDistancia } from "@/lib/guia/time";
import { mapsDirections } from "./ui";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function popupHtml(p: Place | Restaurant) {
  const d = p.distancia;
  const dist = d
    ? `<p class="gm-dist">${esc(d.faixa ?? "≈ " + fmtDistancia(d.metros))} · ${d.modo === "a-pe" ? `${d.minutos} min a pé` : `~${d.minutos} min de carro`}</p>`
    : p.categoria === "base"
      ? `<p class="gm-dist">Ponto de partida</p>`
      : "";
  const mode = d?.modo === "a-pe" ? "walking" : "driving";
  const aviso = "aviso" in p && p.aviso ? `<p class="gm-warn">${esc(p.aviso)}</p>` : "";
  return `
    <div class="gm-pop">
      <p class="gm-cat">${esc(categoryLabels[p.categoria])}</p>
      <p class="gm-name">${esc(p.nome)}</p>
      <p class="gm-desc">${esc(p.resumo)}</p>
      ${dist}${aviso}
      <a class="gm-btn" href="${mapsDirections(p.coords, mode)}" target="_blank" rel="noopener noreferrer">Abrir rota no Google Maps</a>
    </div>`;
}

export default function LeafletMap({ places }: { places: (Place | Restaurant)[] }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    }).addTo(m);
    m.attributionControl.setPrefix(false);
    layer.current = L.layerGroup().addTo(m);
    map.current = m;
    // ativa o zoom pela roda só depois de um clique, para não prender a rolagem da página
    m.on("click", () => m.scrollWheelZoom.enable());
    m.on("mouseout", () => m.scrollWheelZoom.disable());
    return () => {
      m.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const m = map.current;
    const g = layer.current;
    if (!m || !g) return;
    g.clearLayers();
    const bounds: L.LatLngExpression[] = [];
    places.forEach((p) => {
      const base = p.categoria === "base";
      const icon = L.divIcon({
        className: "",
        html: `<span class="gm-pin cat-${p.categoria}${base ? " gm-pin-base" : ""}" aria-hidden="true"></span>`,
        iconSize: base ? [30, 30] : [22, 22],
        iconAnchor: base ? [15, 15] : [11, 11],
        popupAnchor: [0, -12],
      });
      L.marker(p.coords, { icon, title: p.nome, alt: p.nome, keyboard: true, zIndexOffset: base ? 1000 : 0 })
        .bindPopup(popupHtml(p), { maxWidth: 280, closeButton: true })
        .addTo(g);
      bounds.push(p.coords);
    });
    if (bounds.length > 1) m.fitBounds(L.latLngBounds(bounds), { padding: [36, 36], maxZoom: 15 });
    else if (bounds.length === 1) m.setView(bounds[0], 15);
  }, [places]);

  return <div ref={el} className="guia-map h-full w-full" role="region" aria-label="Mapa interativo da região de Muro Alto" />;
}
