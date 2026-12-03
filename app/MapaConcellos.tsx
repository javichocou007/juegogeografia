"use client";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useEffect, useMemo, useState, useRef, useSyncExternalStore } from 'react';
import { PROVINCE_BORDERS_PATH } from "./provinceBorders";
import { CONCELLOS_PATHS, type ConcelloId } from "./data/concellos";
import {
    CONCELLOS_POR_PROVINCIA as CONCELLOS_POR_PROVINCIA_OFICIAL,
    INFO_CONCELLO,
} from "./data/comarcas";
import { getComarcaBorderPath, getProvinciaBorderPath } from "./utils/regionBorders";
import { normalizeConcelloName } from "./utils/normalizeConcello";
import { useGameAudio } from "./hooks/useGameAudio";
import { useGameTimer } from "./hooks/useGameTimer";
import { useMapZoom } from "./hooks/useMapZoom";

export type MapMode = "proporcional" | "ancho";
export type ProvinceMode = "galicia" | "coruna" | "lugo" | "ourense" | "pontevedra";
export type GameMode = "clic" | "escribir-todos" | "escribir-senalado";

const WIDE_SCALE_X = 800 / 587;
const emptySubscribe = () => () => {};

const CONCELLOS_GALICIA: readonly ConcelloId[] = CONCELLOS_PATHS.map((concello) => concello.id);
const CONCELLO_PATH_BY_ID: ReadonlyMap<ConcelloId, string> = new Map(
    CONCELLOS_PATHS.map((concello) => [concello.id, concello.d])
);

const CONCELLOS_POR_PROVINCIA: Record<ProvinceMode, readonly ConcelloId[]> = {
    galicia: CONCELLOS_GALICIA,
    coruna: CONCELLOS_POR_PROVINCIA_OFICIAL["A Coruña"],
    lugo: CONCELLOS_POR_PROVINCIA_OFICIAL["Lugo"],
    ourense: CONCELLOS_POR_PROVINCIA_OFICIAL["Ourense"],
    pontevedra: CONCELLOS_POR_PROVINCIA_OFICIAL["Pontevedra"],
};

function pickRandomConcello(lista: readonly ConcelloId[]): ConcelloId | "" {
    if (lista.length === 0) return "";
    return lista[Math.floor(Math.random() * lista.length)];
}

export default function MapaConcellos({
    mapMode = "proporcional",
    provinceMode = "galicia",
    gameMode = "clic",
    timerEnabled = false,
    hintsEnabled = true,
}: {
    mapMode?: MapMode;
    provinceMode?: ProvinceMode;
    gameMode?: GameMode;
    timerEnabled?: boolean;
    hintsEnabled?: boolean;
}) {
    const isWide = mapMode === "ancho";

    const activeConcellos = CONCELLOS_POR_PROVINCIA[provinceMode];
    const activeSet = new Set<string>(activeConcellos);
    const dimmedConcellos = provinceMode === "galicia" ? [] : CONCELLOS_GALICIA.filter(c => !activeSet.has(c));

    const COLORES = {
        blanco: "#f4f4f4",
        amarillo: "#ffd970",
        naranja: "#e2b22d",
        rojo: "#bf4140",
        fallo: "#702e2eff",
        defecto: "#f3f4f7",
        atenuado: "#166c38",
        gris: "#9ca3af"
    };

    // Estado del juego
    const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
    const [intentos, setIntentos] = useState(0);
    const [acertados, setAcertados] = useState<Record<string, string>>({});
    const [clickInfo, setClickInfo] = useState<{ id: string; x: number; y: number; key: number; zoomScale: number } | null>(null);
    const [disponibles, setDisponibles] = useState<ConcelloId[]>(() => [...activeConcellos]);
    const [objetivo, setObjetivo] = useState<ConcelloId | "">(() => pickRandomConcello(activeConcellos));
    const [puntos, setPuntos] = useState(0);
    const [showSummary, setShowSummary] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [ultimoEscrito, setUltimoEscrito] = useState<ConcelloId | "">("");
    const [timerStarted, setTimerStarted] = useState(false);

    // Refs y hooks
    const clickStartPos = useRef({ x: 0, y: 0 });
    const { mapContainerRef, transformRef, getZoomScale } = useMapZoom();
    const { playCorrect, playIncorrect } = useGameAudio();
    const { formattedTime } = useGameTimer(timerStarted, showSummary);

    const normalizedToConcello = useMemo(() => {
        const map = new Map<string, ConcelloId>();
        for (const id of activeConcellos) {
            map.set(normalizeConcelloName(id), id);
        }
        return map;
    }, [activeConcellos]);

    const disponiblesSet = useMemo(() => new Set<ConcelloId>(disponibles), [disponibles]);

    // Pistas progresivas de borde: 1.er fallo -> provincia, 2.º fallo -> comarca
    const objetivoInfo = objetivo ? INFO_CONCELLO[objetivo] : null;
    const hintsActive = isMounted && hintsEnabled && gameMode === "clic" && objetivoInfo;
    const provinciaBorderHint =
        hintsActive && intentos === 1
            ? getProvinciaBorderPath(objetivoInfo.provincia)
            : null;
    const comarcaBorderHint =
        hintsActive && intentos === 2
            ? getComarcaBorderPath(objetivoInfo.comarca)
            : null;

    const objetivoPreviewColor =
        gameMode === "escribir-senalado" && objetivo
            ? intentos === 0
                ? COLORES.gris
                : intentos === 1
                    ? COLORES.amarillo
                    : COLORES.naranja
            : null;
    const highlightedBorderId =
        gameMode === "escribir-senalado"
            ? objetivo
            : gameMode === "escribir-todos"
                ? ultimoEscrito
                : "";
    const objetivoBorderPath =
        isMounted && highlightedBorderId
            ? CONCELLO_PATH_BY_ID.get(highlightedBorderId) ?? null
            : null;

    const nuevaPregunta = (listaActualizada: readonly ConcelloId[]) => {
        if (listaActualizada.length === 0) {
            setObjetivo("");
            setShowSummary(true);
            return;
        }
        setObjetivo(pickRandomConcello(listaActualizada));
    };

    useEffect(() => {
        transformRef.current?.resetTransform(0);
    }, [mapMode, transformRef]);

    const acertarConcello = (id: ConcelloId) => {
        if (!timerStarted) setTimerStarted(true);
        playCorrect();

        let colorFinal = COLORES.blanco;
        if (intentos === 1) colorFinal = COLORES.amarillo;
        if (intentos === 2) colorFinal = COLORES.naranja;
        if (intentos >= 3) colorFinal = COLORES.rojo;

        setAcertados(prev => ({ ...prev, [id]: colorFinal }));
        setUltimoEscrito(id);
        const listaActualizada = disponibles.filter(c => c !== id);
        setDisponibles(listaActualizada);

        if (intentos <= 2) setPuntos(prev => prev + 1);

        setIntentos(0);
        nuevaPregunta(listaActualizada);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const nextValue = e.target.value;
        if (!timerStarted && nextValue.trim().length > 0) {
            setTimerStarted(true);
        }
        if (gameMode === "escribir-todos") {
            const matchedId = normalizedToConcello.get(normalizeConcelloName(nextValue));
            if (matchedId && disponiblesSet.has(matchedId)) {
                acertarConcello(matchedId);
                setInputValue("");
                return;
            }
        }
        setInputValue(nextValue);
    };

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (gameMode !== "escribir-senalado" || !objetivo || !inputValue.trim()) return;
        if (!timerStarted) setTimerStarted(true);

        if (normalizeConcelloName(inputValue) === normalizeConcelloName(objetivo)) {
            acertarConcello(objetivo);
            setInputValue("");
            return;
        }

        playIncorrect();
        setInputValue("");

        if (intentos >= 2) {
            setAcertados(prev => ({ ...prev, [objetivo]: COLORES.rojo }));
            const listaActualizada = disponibles.filter(c => c !== objetivo);
            setDisponibles(listaActualizada);
            setIntentos(0);
            nuevaPregunta(listaActualizada);
        } else {
            setIntentos(prev => prev + 1);
        }
    };

    const manejarClic = (e: React.MouseEvent<SVGGElement>) => {
        if (gameMode !== "clic") return;
        const target = e.target as SVGElement;
        if (target.tagName !== 'path') return;

        const idPulsado = target.id;
        if (!activeSet.has(idPulsado)) return;
        if (!timerStarted) setTimerStarted(true);

        const zoomScale = getZoomScale();
        const timestamp = Date.now();
        setClickInfo({ id: idPulsado, x: e.clientX, y: e.clientY, key: timestamp, zoomScale });
        setTimeout(() => {
            setClickInfo(prev => prev?.key === timestamp ? null : prev);
        }, 750);

        if (objetivo && idPulsado === objetivo) {
            acertarConcello(objetivo);
        } else {
            if (acertados[idPulsado]) return;
            playIncorrect();
            setIntentos(prev => prev + 1);

            if (objetivo && intentos >= 2) {
                setAcertados(prev => ({ ...prev, [objetivo]: COLORES.fallo }));
            }
        }
    };

    return (
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center w-full gap-2 lg:gap-4 xl:gap-6">
            <div className='flex items-center justify-center p-1 lg:p-0 lg:w-[230px] xl:w-[308px] 2xl:w-[358px] shrink-0'>

                <div className="flex flex-col justify-center text-white bg-[#0c2151]/80 rounded-lg p-3 gap-2 w-full font-bold text-center">

                    {gameMode === "clic" ? (
                        <div className=" text-xl text-white bg-[#0c2151] mx-auto p-2 rounded-lg border-white border-1">

                            {isMounted ? objetivo : ""}
                        </div>
                    ) : (
                        <form onSubmit={handleFormSubmit} className="mx-auto w-full max-w-sm">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={handleInputChange}
                                placeholder={
                                    gameMode === "escribir-todos"
                                        ? "Escribe un concello..."
                                        : "Escribe el concello..."
                                }
                                aria-label={
                                    gameMode === "escribir-todos"
                                        ? "Escribe el nombre de un concello"
                                        : "Escribe el nombre del concello señalado"
                                }
                                autoComplete="off"
                                spellCheck={false}
                                disabled={!isMounted || showSummary}
                                className="w-full text-base lg:text-lg text-white bg-[#0c2151] px-3 py-2 rounded-lg border border-white text-center focus:outline-none focus:border-[#FCCE10] placeholder:text-white/50 disabled:opacity-60"
                            />
                        </form>
                    )}
                    <div className="flex items-center justify-center gap-3 text-white tabular-nums">
                        <span>{puntos}/{activeConcellos.length}</span>
                        {timerEnabled && (
                            <span className="text-[#FCCE10]">{formattedTime}</span>
                        )}
                    </div>
                </div>
            </div>
            <div className={`flex items-center justify-center w-full lg:flex-1 lg:h-[98dvh] lg:[container-type:size] ${isWide ? "lg:max-w-[calc(98dvh*832/619)]" : "lg:max-w-[calc(98dvh*610.48/619)]"}`}>
                <div ref={mapContainerRef} className={`flex justify-center items-center bg-[#95bec8] w-full max-h-[75dvh] mb-4 lg:mb-0 lg:max-h-none lg:max-w-none lg:aspect-auto rounded-lg overflow-hidden ${isWide ? "aspect-[800/619] max-w-[calc(75dvh*800/619)] lg:w-[min(100cqw,calc(100cqh*832/619))] lg:h-[min(100cqh,calc(100cqw*619/832))]" : "aspect-[587/619] max-w-[calc(75dvh*587/619)] lg:w-[min(100cqw,calc(100cqh*610.48/619))] lg:h-[min(100cqh,calc(100cqw*619/610.48))]"}`}>

                {isMounted && (
                    <style>{`
          ${dimmedConcellos
                            .map((id) => `#${CSS.escape(id)} { fill: ${COLORES.atenuado} !important; cursor: default !important; }`)
                            .join('\n')}
          ${Object.entries(acertados)
                            .map(([id, color]) => `#${CSS.escape(id)} { fill: ${color} !important; }`)
                            .join('\n')}
          ${objetivo && objetivoPreviewColor
                            ? `#${CSS.escape(objetivo)} { fill: ${objetivoPreviewColor} !important; }`
                            : ''}
          @keyframes floatFade {
              0% { opacity: 1; transform: translate(-50%, -50%) scale(var(--zoom-scale, 1)); }
              80% { opacity: 1; transform: translate(-50%, -100%) scale(var(--zoom-scale, 1)); }
              100% { opacity: 0; transform: translate(-50%, -120%) scale(var(--zoom-scale, 1)); }
          }
                `}</style>
                )}
                {clickInfo && (
                    <div
                        key={clickInfo.key}
                        className="fixed pointer-events-none z-50 bg-[#37915a] text-white px-3 py-1 rounded-md text-sm font-bold shadow-md border border-white/20"
                        style={{
                            left: clickInfo.x,
                            top: clickInfo.y,
                            animation: 'floatFade 750ms ease-out forwards',
                            '--zoom-scale': clickInfo.zoomScale
                        } as React.CSSProperties}
                    >
                        {clickInfo.id}
                    </div>
                )}
                {showSummary && (() => {
                    const valores = Object.values(acertados);
                    const resumen = [
                        { label: "1.er intento", color: COLORES.blanco, count: valores.filter(c => c === COLORES.blanco).length },
                        { label: "2.º intento", color: COLORES.amarillo, count: valores.filter(c => c === COLORES.amarillo).length },
                        { label: "3.er intento", color: COLORES.naranja, count: valores.filter(c => c === COLORES.naranja).length },
                        { label: "4 o más intentos", color: COLORES.rojo, count: valores.filter(c => c === COLORES.rojo).length },
                    ];
                    return (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                            onClick={() => setShowSummary(false)}
                        >
                            <div
                                className="bg-[#0c2151] text-white border-2 border-[#FCCE10] rounded-xl p-6 w-full max-w-sm shadow-2xl flex flex-col gap-4"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <h2 className="text-xl font-bold text-[#FCCE10]">¡Mapa completado!</h2>
                                        <p className="text-sm text-white/80">Puntuación: {puntos}/{activeConcellos.length}</p>
                                        {timerEnabled && (
                                            <p className="text-sm text-white/80">Tiempo: {formattedTime}</p>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setShowSummary(false)}
                                        aria-label="Cerrar"
                                        className="text-white/70 hover:text-white text-xl font-bold leading-none cursor-pointer px-1"
                                    >
                                        ×
                                    </button>
                                </div>
                                <div className="flex flex-col gap-2.5">
                                    {resumen.map((item) => (
                                        <div key={item.label} className="flex items-center justify-between bg-white/10 rounded-lg px-3 py-2">
                                            <div className="flex items-center gap-2.5">
                                                <span
                                                    className="w-5 h-5 rounded border border-white/40 shrink-0"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                <span className="text-sm font-medium">{item.label}</span>
                                            </div>
                                            <span className="font-bold text-[#FCCE10]">{item.count}</span>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowSummary(false)}
                                    className="w-full bg-[#FCCE10] text-[#0c2151] font-bold py-2 rounded-lg hover:bg-[#ffd94a] transition-colors cursor-pointer"
                                >
                                    Cerrar
                                </button>
                            </div>
                        </div>
                    );
                })()}
                <TransformWrapper
                    ref={transformRef}
                    wheel={{ step: 0.1 }}
                    smooth={false}
                    velocityAnimation={{ disabled: true }}
                    zoomAnimation={{ disabled: true }}
                    autoAlignment={{ disabled: true }}
                    minScale={1}
                    maxScale={8}
                    centerOnInit={true}
                    doubleClick={{ disabled: true }}
                >
                    <TransformComponent
                        wrapperStyle={{ width: "100%", height: "100%" }}
                        contentClass="p-[calc(0.375rem+1%)] lg:p-[calc(0.5rem+1%)]"
                        contentStyle={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" version="1.2" baseProfile="tiny" viewBox={isWide ? "0 0 800 619" : "0 0 587 619"} strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                            <g id="Municipios_-7023933172321596289" transform={isWide ? `scale(${WIDE_SCALE_X} 1)` : undefined} className="
                    [&>path]:fill-[#1e8346] 
                    [&>path]:stroke-[#95bec8] 
                    [&>path]:stroke-[0.5]
                    [&>path]:cursor-pointer
                    [&>path]:hover:fill-[#37915a]"

                                onPointerDown={(e) => {
                                    clickStartPos.current = { x: e.clientX, y: e.clientY };
                                }}
                                onClick={(e) => {
                                    const dx = e.clientX - clickStartPos.current.x;
                                    const dy = e.clientY - clickStartPos.current.y;
                                    if (Math.sqrt(dx * dx + dy * dy) > 5) return; // Si se movió más de 5px, es arrastre
                                    manejarClic(e);
                                }}

                            >

                                {CONCELLOS_PATHS.map((concello) => (
                                    <path key={concello.id} id={concello.id} d={concello.d} />
                                ))}
                            </g>
                            <g id="Bordes_Provincias" transform={isWide ? `scale(${WIDE_SCALE_X} 1)` : undefined} pointerEvents="none">
                                <path d={PROVINCE_BORDERS_PATH} fill="none" stroke="#95bec8" strokeWidth={1.5} />
                            </g>
                            {provinciaBorderHint && (
                                <g
                                    id="Pista_Borde_Provincia"
                                    transform={isWide ? `scale(${WIDE_SCALE_X} 1)` : undefined}
                                    pointerEvents="none"
                                >
                                    <path d={provinciaBorderHint} fill="none" stroke={COLORES.amarillo} strokeWidth={1.5} />
                                </g>
                            )}
                            {comarcaBorderHint && (
                                <g
                                    id="Pista_Borde_Comarca"
                                    transform={isWide ? `scale(${WIDE_SCALE_X} 1)` : undefined}
                                    pointerEvents="none"
                                >
                                    <path d={comarcaBorderHint} fill="none" stroke={COLORES.naranja} strokeWidth={1.5} />
                                </g>
                            )}
                            {objetivoBorderPath && (
                                <g
                                    id="Borde_Objetivo"
                                    transform={isWide ? `scale(${WIDE_SCALE_X} 1)` : undefined}
                                    pointerEvents="none"
                                >
                                    <path
                                        d={objetivoBorderPath}
                                        fill="none"
                                        stroke="#000000"
                                        strokeWidth={1}
                                        vectorEffect="non-scaling-stroke"
                                    />
                                </g>
                            )}
                        </svg>
                    </TransformComponent>
                </TransformWrapper>
                </div>
            </div>

        </div>
    );
}