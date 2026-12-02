"use client";

import { useState } from "react";
import MapaConcellos, { GameMode, MapMode, ProvinceMode } from "./MapaConcellos";

export default function JuegoGeografia() {
  const [mapMode, setMapMode] = useState<MapMode>("proporcional");
  const [provinceMode, setProvinceMode] = useState<ProvinceMode>("galicia");
  const [gameMode, setGameMode] = useState<GameMode>("clic");
  const [timerEnabled, setTimerEnabled] = useState<boolean>(false);
  const [hintsEnabled, setHintsEnabled] = useState<boolean>(true);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      <header className="bg-[#0c2151] px-3 py-2.5 desktop:px-4 desktop:py-0 desktop:h-[88px] border-b border-[#cbd5e1] flex flex-col desktop:flex-row items-center justify-between gap-2 desktop:flex-nowrap desktop:gap-3 xl:grid xl:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center justify-between w-full desktop:contents">
          <h1 className="text-xl sm:text-2xl lg:text-2xl xl:text-3xl font-bold text-[#FCCE10] text-center whitespace-nowrap shrink-0 desktop:order-2">
            Juego de Geografía
          </h1>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Cerrar menú de opciones" : "Abrir menú de opciones"}
            aria-expanded={menuOpen}
            className="desktop:hidden inline-flex items-center justify-center p-2 rounded-md text-white border border-white/60 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

        <div className={`${menuOpen ? "grid grid-cols-1 sm:grid-cols-2 pt-2 border-t border-white/20" : "hidden"} w-full gap-2 desktop:order-1 desktop:flex desktop:flex-wrap desktop:items-center desktop:justify-start desktop:w-auto desktop:pt-0 desktop:border-t-0 desktop:gap-1.5 xl:gap-2`}>
          <label htmlFor="timer-mode-select" className="sr-only">
            Cronómetro
          </label>
          <select
            id="timer-mode-select"
            value={timerEnabled ? "on" : "off"}
            onChange={(e) => setTimerEnabled(e.target.value === "on")}
            className="w-full desktop:w-auto bg-[#0c2151] text-white border border-white rounded-md px-2.5 py-2 desktop:px-2 desktop:py-1 xl:px-2.5 xl:py-1.5 text-sm desktop:text-xs xl:text-sm font-semibold cursor-pointer focus:outline-none"
          >
            <option value="off">Sin cronómetro</option>
            <option value="on">Con cronómetro</option>
          </select>

          <label htmlFor="hints-mode-select" className="sr-only">
            Pistas
          </label>
          <select
            id="hints-mode-select"
            value={hintsEnabled ? "on" : "off"}
            onChange={(e) => setHintsEnabled(e.target.value === "on")}
            className="w-full desktop:w-auto bg-[#0c2151] text-white border border-white rounded-md px-2.5 py-2 desktop:px-2 desktop:py-1 xl:px-2.5 xl:py-1.5 text-sm desktop:text-xs xl:text-sm font-semibold cursor-pointer focus:outline-none"
          >
            <option value="on">Con pistas</option>
            <option value="off">Sin pistas</option>
          </select>
        </div>

        <div className={`${menuOpen ? "grid grid-cols-1 sm:grid-cols-3" : "hidden"} w-full gap-2 desktop:order-3 desktop:flex desktop:flex-wrap desktop:items-center desktop:justify-end desktop:w-auto desktop:gap-1.5 xl:gap-2`}>
          <label htmlFor="province-mode-select" className="sr-only">
            Modo de provincia
          </label>
          <select
            id="province-mode-select"
            value={provinceMode}
            onChange={(e) => setProvinceMode(e.target.value as ProvinceMode)}
            className="w-full desktop:w-auto bg-[#0c2151] text-white border border-white rounded-md px-2.5 py-2 desktop:px-2 desktop:py-1 xl:px-2.5 xl:py-1.5 text-sm desktop:text-xs xl:text-sm font-semibold cursor-pointer focus:outline-none"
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
            className="w-full desktop:w-auto bg-[#0c2151] text-white border border-white rounded-md px-2.5 py-2 desktop:px-2 desktop:py-1 xl:px-2.5 xl:py-1.5 text-sm desktop:text-xs xl:text-sm font-semibold cursor-pointer focus:outline-none"
          >
            <option value="proporcional">Mapa real</option>
            <option value="ancho">Mapa ancho</option>
          </select>

          <label htmlFor="game-mode-select" className="sr-only">
            Modo de juego
          </label>
          <select
            id="game-mode-select"
            value={gameMode}
            onChange={(e) => setGameMode(e.target.value as GameMode)}
            className="w-full desktop:w-auto bg-[#0c2151] text-white border border-white rounded-md px-2.5 py-2 desktop:px-2 desktop:py-1 xl:px-2.5 xl:py-1.5 text-sm desktop:text-xs xl:text-sm font-semibold cursor-pointer focus:outline-none"
          >
            <option value="clic">Buscar en el mapa</option>
            <option value="escribir-todos">Escribir todos</option>
            <option value="escribir-senalado">Escribir señalado</option>
          </select>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-start min-h-[102dvh] p-2 desktop:min-h-0 desktop:justify-center desktop:px-4 desktop:pt-[calc(1dvh+12px)] desktop:pb-[calc(1dvh+16px)] bg-white w-full">
        <MapaConcellos
          key={`${provinceMode}-${gameMode}`}
          mapMode={mapMode}
          provinceMode={provinceMode}
          gameMode={gameMode}
          timerEnabled={timerEnabled}
          hintsEnabled={hintsEnabled}
        />
      </main>

      <footer className="bg-[#0c2151] text-right text-[#FCCE10] p-3 select-none">
        Juego de Geografía
      </footer>
    </div>
  );
}
