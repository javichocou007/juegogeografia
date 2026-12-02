"use client";
import { useCallback, useEffect, useRef } from "react";
import type { ReactZoomPanPinchContentRef } from "react-zoom-pan-pinch";

// Multiplicadores para reducir la velocidad del zoom con rueda de ratón
// (el trackpad y el móvil no se ven afectados)
const MOUSE_ZOOM_IN = 0.2;
const MOUSE_ZOOM_OUT = 0.4;
const MOUSE_DELTA_THRESHOLD = 50; // deltaY >= 50 indica rueda de ratón

export function useMapZoom() {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const transformRef = useRef<ReactZoomPanPinchContentRef>(null);

    // Interceptor de rueda: zoom manual con ratón, trackpad pasa directo a la librería
    useEffect(() => {
        const el = mapContainerRef.current;
        if (!el) return;

        const handleMouseWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaY) < MOUSE_DELTA_THRESHOLD) return; // Trackpad: dejar pasar

            e.preventDefault();
            e.stopPropagation();

            const ref = transformRef.current;
            if (!ref) return;

            const { positionX, positionY, scale } = ref.state;
            const multiplier = e.deltaY > 0 ? MOUSE_ZOOM_OUT : MOUSE_ZOOM_IN;
            const ratio = 1 - (e.deltaY * multiplier) / 300;
            const newScale = Math.min(Math.max(scale * ratio, 1), 8);

            // Zoom centrado en el cursor
            const rect = el.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const scaleFactor = newScale / scale;
            const newX = mouseX - (mouseX - positionX) * scaleFactor;
            const newY = mouseY - (mouseY - positionY) * scaleFactor;

            ref.setTransform(newX, newY, newScale, 0);
        };

        el.addEventListener("wheel", handleMouseWheel, { capture: true, passive: false });
        return () => el.removeEventListener("wheel", handleMouseWheel, { capture: true });
    }, []);

    const getZoomScale = useCallback(() => {
        const currentScale = window.visualViewport ? window.visualViewport.scale : 1;
        return 1 / currentScale;
    }, []);

    return { mapContainerRef, transformRef, getZoomScale };
}
