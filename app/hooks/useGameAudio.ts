"use client";
import { useCallback, useEffect, useRef, type RefObject } from "react";

export function useGameAudio() {
    const audioContextRef = useRef<AudioContext | null>(null);
    const correctBufferRef = useRef<AudioBuffer | null>(null);
    const incorrectBufferRef = useRef<AudioBuffer | null>(null);
    const activeCorrectSourceRef = useRef<AudioBufferSourceNode | null>(null);
    const activeIncorrectSourceRef = useRef<AudioBufferSourceNode | null>(null);

    useEffect(() => {
        const AudioContextClass =
            window.AudioContext ||
            (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
            audioContextRef.current = new AudioContextClass();
            const loadSound = async (url: string, ref: RefObject<AudioBuffer | null>) => {
                try {
                    const response = await fetch(url);
                    const arrayBuffer = await response.arrayBuffer();
                    const audioBuffer = await audioContextRef.current!.decodeAudioData(arrayBuffer);
                    ref.current = audioBuffer;
                } catch (error) {
                    console.error("Error loading audio:", url, error);
                }
            };
            loadSound("/correct.mp3", correctBufferRef);
            loadSound("/incorrect.mp3", incorrectBufferRef);
        }
    }, []);

    const playSound = useCallback(
        (
            bufferRef: RefObject<AudioBuffer | null>,
            sourceRef: RefObject<AudioBufferSourceNode | null>
        ) => {
            if (!audioContextRef.current || !bufferRef.current) return;
            if (audioContextRef.current.state === "suspended") {
                audioContextRef.current.resume();
            }
            if (sourceRef.current) {
                try {
                    sourceRef.current.stop();
                } catch {
                    /* ya parado */
                }
            }
            const source = audioContextRef.current.createBufferSource();
            source.buffer = bufferRef.current;
            source.connect(audioContextRef.current.destination);
            source.start(0);
            sourceRef.current = source;
        },
        []
    );

    const playCorrect = useCallback(() => {
        playSound(correctBufferRef, activeCorrectSourceRef);
    }, [playSound]);

    const playIncorrect = useCallback(() => {
        playSound(incorrectBufferRef, activeIncorrectSourceRef);
    }, [playSound]);

    return { playCorrect, playIncorrect };
}
