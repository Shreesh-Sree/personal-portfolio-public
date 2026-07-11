"use client";

import { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";

interface SoundContextType {
    playClick: () => void;
    playHover: () => void;
    playError: () => void;
    playSuccess: () => void;
    toggleMute: () => void;
    isMuted: boolean;
}

const SoundContext = createContext<SoundContextType | null>(null);

export function useSound() {
    const context = useContext(SoundContext);
    if (!context) {
        throw new Error("useSound must be used within a SoundProvider");
    }
    return context;
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
    const [isMuted, setIsMuted] = useState(true);
    const audioContextRef = useRef<AudioContext | null>(null);

    // Initialize AudioContext on first user interaction
    const initAudio = useCallback(() => {
        if (!audioContextRef.current) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        if (audioContextRef.current.state === 'suspended') {
            audioContextRef.current.resume();
        }
    }, []);

    useEffect(() => {
        const handleInteraction = () => initAudio();
        window.addEventListener('click', handleInteraction);
        window.addEventListener('keydown', handleInteraction);
        return () => {
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('keydown', handleInteraction);
        };
    }, [initAudio]);

    // Oscillator Helper
    const playTone = useCallback((freq: number, type: OscillatorType, duration: number, vol: number) => {
        if (isMuted || !audioContextRef.current) return;

        const ctx = audioContextRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        
        gain.gain.setValueAtTime(vol, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
    }, [isMuted]);

    // SFX Presets
    const playClick = useCallback(() => {
        // High pitched tech snap
        playTone(1200, 'sine', 0.05, 0.1);
        setTimeout(() => playTone(800, 'square', 0.03, 0.05), 10);
    }, [playTone]);

    const playHover = useCallback(() => {
        // Very subtle high frequency chirp
        playTone(2000, 'sine', 0.02, 0.02);
    }, [playTone]);

    const playError = useCallback(() => {
        playTone(150, 'sawtooth', 0.3, 0.2);
        setTimeout(() => playTone(100, 'sawtooth', 0.3, 0.2), 100);
    }, [playTone]);

    const playSuccess = useCallback(() => {
        playTone(800, 'sine', 0.1, 0.1);
        setTimeout(() => playTone(1200, 'sine', 0.2, 0.1), 100);
    }, [playTone]);

    const toggleMute = () => setIsMuted(prev => !prev);

    return (
        <SoundContext.Provider value={{ playClick, playHover, playError, playSuccess, toggleMute, isMuted }}>
            {children}
            {/* Global event listeners for generic interactions */}
            <SoundListener />
        </SoundContext.Provider>
    );
}

// Internal component to attach global listeners
function SoundListener() {
    const { playClick, playHover } = useSound();

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest('button') || target.closest('a') || target.getAttribute('role') === 'button') {
                playClick();
            }
        };

        const handleMouseOver = (e: MouseEvent) => {
             const target = e.target as HTMLElement;
             if (target.closest('button') || target.closest('a')) {
                 playHover();
             }
        };

        window.addEventListener('click', handleClick);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('click', handleClick);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [playClick, playHover]);

    return null;
}
