"use client";

import { useEffect, useState } from "react";

export function formatElapsedTime(totalSeconds: number): string {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function useGameTimer(
    enabled: boolean,
    isStopped: boolean
): { elapsedSeconds: number; formattedTime: string } {
    const [elapsedSeconds, setElapsedSeconds] = useState(0);

    useEffect(() => {
        if (!enabled || isStopped) return;

        const intervalId = window.setInterval(() => {
            setElapsedSeconds((prev) => prev + 1);
        }, 1000);

        return () => {
            window.clearInterval(intervalId);
        };
    }, [enabled, isStopped]);

    return {
        elapsedSeconds,
        formattedTime: formatElapsedTime(elapsedSeconds),
    };
}
