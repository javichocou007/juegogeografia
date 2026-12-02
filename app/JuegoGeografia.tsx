"use client";

import { useState } from "react";
import MapaConcellos, { MapMode, ProvinceMode } from "./MapaConcellos";

export default function JuegoGeografia() {
  const [mapMode, setMapMode] = useState<MapMode>("proporcional");
  const [provinceMode, setProvinceMode] = useState<ProvinceMode>("galicia");

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      <header className="bg-[#0c2151] p-4 md:p-6 border-b border-[#cbd5e1] flex flex-wrap items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr]">
        <div className="hidden md:block" />
        <h1 className="text-2xl md:text-4xl font-bold text-[#FCCE10] text-center">
          Juego de Geografía
        </h1>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <label htmlFor="province-mode-select" className="sr-only">
            Modo de provincia
          </label>
          <select
            id="province-mode-select"
            value={provinceMode}
            onChange={(e) => setProvinceMode(e.target.value as ProvinceMode)}
            className="bg-[#0c2151] text-[#FCCE10] border border-[#FCCE10]/60 rounded-md px-2.5 py-1.5 text-sm font-semibold cursor-pointer focus:outline-none"
          >
            <option value="galicia">Toda Galicia (313)</option>
            <option value="coruna">A Coruña (93)</option>
            <option value="lugo">Lugo (67)</option>
            <option value="ourense">Ourense (92)</option>
            <option value="pontevedra">Pontevedra (61)</option>
          </select>

          <label htmlFor="map-mode-select" className="sr-only">
            Formato del mapa
          </label>
          <select
            id="map-mode-select"
            value={mapMode}
            onChange={(e) => setMapMode(e.target.value as MapMode)}
            className="bg-[#0c2151] text-[#FCCE10] border border-[#FCCE10]/60 rounded-md px-2.5 py-1.5 text-sm font-semibold cursor-pointer focus:outline-none"
          >
            <option value="proporcional">Mapa real</option>
            <option value="ancho">Mapa ancho (original)</option>
          </select>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-2 md:p-4 bg-white w-full max-w-7xl mx-auto">
        <MapaConcellos key={provinceMode} mapMode={mapMode} provinceMode={provinceMode} />
      </main>

      <footer className="bg-[#0c2151] text-right text-[#FCCE10] p-3 select-none">
        Juego de Geografía
      </footer>
    </div>
  );
}
