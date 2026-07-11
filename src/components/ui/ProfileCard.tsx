"use client";

import React, { useEffect, useRef, useCallback, useMemo, useState } from 'react';
import Image from "next/image";
import Link from "next/link";

interface ProfileCardProps {
    avatarUrl?: string;
    iconUrl?: string;
    grainUrl?: string;
    innerGradient?: string;
    behindGlowEnabled?: boolean;
    behindGlowColor?: string;
    behindGlowSize?: string;
    className?: string;
    enableTilt?: boolean;
    enableMobileTilt?: boolean;
    mobileTiltSensitivity?: number;
    miniAvatarUrl?: string;
    name?: string;
    title?: string;
    handle?: string;
    status?: string;
    contactText?: string;
    showUserInfo?: boolean;
    onContactClick?: () => void;
    contactHref?: string;
}

const DEFAULT_INNER_GRADIENT = 'linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)';

const ANIMATION_CONFIG = {
    INITIAL_DURATION: 1200,
    INITIAL_X_OFFSET: 70,
    INITIAL_Y_OFFSET: 60,
    DEVICE_BETA_OFFSET: 20,
    ENTER_TRANSITION_MS: 180
} as const;

const clamp = (v: number, min = 0, max = 100): number => Math.min(Math.max(v, min), max);
const round = (v: number, precision = 3): number => parseFloat(v.toFixed(precision));
const adjust = (v: number, fMin: number, fMax: number, tMin: number, tMax: number): number =>
    round(tMin + ((tMax - tMin) * (v - fMin)) / (fMax - fMin));

const ProfileCardComponent: React.FC<ProfileCardProps> = ({
    avatarUrl = '/shreesh_standing.webp',
    iconUrl = '',
    grainUrl = '',
    innerGradient,
    behindGlowEnabled = true,
    behindGlowColor,
    behindGlowSize,
    className = '',
    enableTilt = true,
    enableMobileTilt = true,
    mobileTiltSensitivity = 5,
    miniAvatarUrl,
    name = 'Sreesanth R',
    title = 'Full Stack Developer',
    handle = 'shreesh',
    status = 'Online',
    contactText = 'Contact',
    showUserInfo = true,
    onContactClick,
    contactHref
}) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const shellRef = useRef<HTMLDivElement>(null);

    const enterTimerRef = useRef<number | null>(null);
    const leaveRafRef = useRef<number | null>(null);
    
    // MOBILE PERFORMANCE: Detect touch/mobile to disable expensive tilt
    const [isMobileDevice, setIsMobileDevice] = useState(false);
    useEffect(() => {
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        const isSmallScreen = window.innerWidth < 1024;
        setIsMobileDevice(isTouchDevice || isSmallScreen);
    }, []);

    // CRITICAL FIX: Completely disable tilt on mobile to eliminate stuttering
    // The RAF loop and pointer tracking is too expensive for mobile devices
    const shouldEnableTilt = enableTilt && !isMobileDevice;

    const tiltEngine = useMemo(() => {
        if (!shouldEnableTilt) return null;

        let rafId: number | null = null;
        let running = false;
        let lastTs = 0;

        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        const DEFAULT_TAU = 0.14;
        const INITIAL_TAU = 0.6;
        let initialUntil = 0;

        const setVarsFromXY = (x: number, y: number) => {
            const shell = shellRef.current;
            const wrap = wrapRef.current;
            if (!shell || !wrap) return;

            const width = shell.clientWidth || 1;
            const height = shell.clientHeight || 1;

            const percentX = clamp((100 / width) * x);
            const percentY = clamp((100 / height) * y);

            const centerX = percentX - 50;
            const centerY = percentY - 50;

            const properties = {
                '--pointer-x': `${percentX}%`,
                '--pointer-y': `${percentY}%`,
                '--background-x': `${adjust(percentX, 0, 100, 35, 65)}%`,
                '--background-y': `${adjust(percentY, 0, 100, 35, 65)}%`,
                '--pointer-from-center': `${clamp(Math.hypot(percentY - 50, percentX - 50) / 50, 0, 1)}`,
                '--pointer-from-top': `${percentY / 100}`,
                '--pointer-from-left': `${percentX / 100}`,
                '--rotate-x': `${round(-(centerX / 5))}deg`,
                '--rotate-y': `${round(centerY / 4)}deg`
            } as Record<string, string>;

            for (const [k, v] of Object.entries(properties)) wrap.style.setProperty(k, v);
        };

        const step = (ts: number) => {
            if (!running) return;
            if (lastTs === 0) lastTs = ts;
            const dt = (ts - lastTs) / 1000;
            lastTs = ts;

            const tau = ts < initialUntil ? INITIAL_TAU : DEFAULT_TAU;
            const k = 1 - Math.exp(-dt / tau);

            currentX += (targetX - currentX) * k;
            currentY += (targetY - currentY) * k;

            setVarsFromXY(currentX, currentY);

            const stillFar = Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05;

            if (stillFar || document.hasFocus()) {
                rafId = requestAnimationFrame(step);
            } else {
                running = false;
                lastTs = 0;
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }
        };

        const start = () => {
            if (running) return;
            running = true;
            lastTs = 0;
            rafId = requestAnimationFrame(step);
        };

        return {
            setImmediate(x: number, y: number) {
                currentX = x;
                currentY = y;
                setVarsFromXY(currentX, currentY);
            },
            setTarget(x: number, y: number) {
                targetX = x;
                targetY = y;
                start();
            },
            toCenter() {
                const shell = shellRef.current;
                if (!shell) return;
                this.setTarget(shell.clientWidth / 2, shell.clientHeight / 2);
            },
            beginInitial(durationMs: number) {
                initialUntil = performance.now() + durationMs;
                start();
            },
            getCurrent() {
                return { x: currentX, y: currentY, tx: targetX, ty: targetY };
            },
            cancel() {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = null;
                running = false;
                lastTs = 0;
            }
        };
    }, [shouldEnableTilt]);

    const getOffsets = (evt: PointerEvent, el: HTMLElement) => {
        const rect = el.getBoundingClientRect();
        return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
    };

    const handlePointerMove = useCallback(
        (event: PointerEvent) => {
            const shell = shellRef.current;
            if (!shell || !tiltEngine) return;
            const { x, y } = getOffsets(event, shell);
            tiltEngine.setTarget(x, y);
        },
        [tiltEngine]
    );

    const handlePointerEnter = useCallback(
        (event: PointerEvent) => {
            const shell = shellRef.current;
            if (!shell || !tiltEngine) return;

            shell.classList.add('active');
            shell.classList.add('entering');
            if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
            enterTimerRef.current = window.setTimeout(() => {
                shell.classList.remove('entering');
            }, ANIMATION_CONFIG.ENTER_TRANSITION_MS);

            const { x, y } = getOffsets(event, shell);
            tiltEngine.setTarget(x, y);
        },
        [tiltEngine]
    );

    const handlePointerLeave = useCallback(() => {
        const shell = shellRef.current;
        if (!shell || !tiltEngine) return;

        tiltEngine.toCenter();

        const checkSettle = () => {
            const { x, y, tx, ty } = tiltEngine.getCurrent();
            const settled = Math.hypot(tx - x, ty - y) < 0.6;
            if (settled) {
                shell.classList.remove('active');
                leaveRafRef.current = null;
            } else {
                leaveRafRef.current = requestAnimationFrame(checkSettle);
            }
        };
        if (leaveRafRef.current) cancelAnimationFrame(leaveRafRef.current);
        leaveRafRef.current = requestAnimationFrame(checkSettle);
    }, [tiltEngine]);

    const handleDeviceOrientation = useCallback(
        (event: DeviceOrientationEvent) => {
            const shell = shellRef.current;
            if (!shell || !tiltEngine) return;

            const { beta, gamma } = event;
            if (beta == null || gamma == null) return;

            const centerX = shell.clientWidth / 2;
            const centerY = shell.clientHeight / 2;
            const x = clamp(centerX + gamma * mobileTiltSensitivity, 0, shell.clientWidth);
            const y = clamp(
                centerY + (beta - ANIMATION_CONFIG.DEVICE_BETA_OFFSET) * mobileTiltSensitivity,
                0,
                shell.clientHeight
            );

            tiltEngine.setTarget(x, y);
        },
        [tiltEngine, mobileTiltSensitivity]
    );

    useEffect(() => {
        if (!shouldEnableTilt || !tiltEngine) return;

        const shell = shellRef.current;
        if (!shell) return;

        const pointerMoveHandler = handlePointerMove as EventListener;
        const pointerEnterHandler = handlePointerEnter as EventListener;
        const pointerLeaveHandler = handlePointerLeave as EventListener;
        const deviceOrientationHandler = handleDeviceOrientation as EventListener;

        shell.addEventListener('pointerenter', pointerEnterHandler);
        shell.addEventListener('pointermove', pointerMoveHandler);
        shell.addEventListener('pointerleave', pointerLeaveHandler);

        const handleClick = () => {
            if (!enableMobileTilt || location.protocol !== 'https:') return;
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const anyMotion = window.DeviceMotionEvent as any;
            if (anyMotion && typeof anyMotion.requestPermission === 'function') {
                anyMotion
                    .requestPermission()
                    .then((state: string) => {
                        if (state === 'granted') {
                            window.addEventListener('deviceorientation', deviceOrientationHandler);
                        }
                    })
                    .catch(console.error);
            } else {
                window.addEventListener('deviceorientation', deviceOrientationHandler);
            }
        };
        shell.addEventListener('click', handleClick);

        const initialX = (shell.clientWidth || 0) - ANIMATION_CONFIG.INITIAL_X_OFFSET;
        const initialY = ANIMATION_CONFIG.INITIAL_Y_OFFSET;
        tiltEngine.setImmediate(initialX, initialY);
        tiltEngine.toCenter();
        tiltEngine.beginInitial(ANIMATION_CONFIG.INITIAL_DURATION);

        return () => {
            shell.removeEventListener('pointerenter', pointerEnterHandler);
            shell.removeEventListener('pointermove', pointerMoveHandler);
            shell.removeEventListener('pointerleave', pointerLeaveHandler);
            shell.removeEventListener('click', handleClick);
            window.removeEventListener('deviceorientation', deviceOrientationHandler);
            if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
            if (leaveRafRef.current) cancelAnimationFrame(leaveRafRef.current);
            tiltEngine.cancel();
            shell.classList.remove('entering');
        };
    }, [
        enableTilt,
        enableMobileTilt,
        tiltEngine,
        handlePointerMove,
        handlePointerEnter,
        handlePointerLeave,
        handleDeviceOrientation,
        shouldEnableTilt
    ]);

    // CSS Variables for dynamic styles
    const cardStyle = useMemo(
        () =>
            ({
                '--icon': iconUrl ? `url(${iconUrl})` : 'none',
                '--inner-gradient': innerGradient ?? DEFAULT_INNER_GRADIENT,
                '--grain': grainUrl ? `url(${grainUrl})` : 'none',
                '--behind-glow-color': behindGlowColor ?? 'rgba(193, 95, 60, 0.5)',
                '--behind-glow-size': behindGlowSize ?? '25%',
                '--sunpillar-1': '#c15f3c',
                '--sunpillar-2': '#d4734f',
                '--sunpillar-3': '#e8e8e8',
                '--sunpillar-4': '#999999',
                '--sunpillar-5': '#666666',
                '--sunpillar-6': '#2a2a2a',
                '--card-radius': '30px',
                '--pointer-x': '50%',
                '--pointer-y': '50%',
                '--background-x': '50%',
                '--background-y': '50%',
                '--pointer-from-center': '0',
                '--pointer-from-left': '0.5',
                '--pointer-from-top': '0.5',
                '--card-opacity': '0',
                '--rotate-x': '0deg',
                '--rotate-y': '0deg',
            }) as React.CSSProperties,
        [iconUrl, innerGradient, grainUrl, behindGlowColor, behindGlowSize]
    );

    const handleContactClick = useCallback(() => {
        onContactClick?.();
    }, [onContactClick]);

    return (
        <div ref={wrapRef} className={`perspective-[500px] transform-gpu translate-z-[0.1px] relative touch-none hover:[--card-opacity:1] pc-wrapper group flex justify-center items-center ${className}`} style={cardStyle}>
            {behindGlowEnabled && (
                <div
                    className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-200 ease-out"
                    style={{
                        background: 'radial-gradient(circle at var(--pointer-x) var(--pointer-y), var(--behind-glow-color) 0%, transparent var(--behind-glow-size))',
                        filter: 'blur(20px) saturate(1.1)',
                        opacity: 'calc(0.8 * var(--card-opacity))'
                    }}
                />
            )}

            <div ref={shellRef} className="relative z-[1] transition-transform duration-180 ease-out entering:transition-transform">
                <section
                    className="
                        h-[55svh] min-h-[300px] max-h-[420px] 
                        md:h-[60svh] md:max-h-[500px] md:min-h-[350px]
                        lg:h-[80svh] lg:max-h-[540px]
                        bg-transparent lg:bg-[#141414]/60
                        shadow-none lg:[box-shadow:rgba(0,0,0,0.4)_calc((var(--pointer-from-left)*10px)-3px)_calc((var(--pointer-from-top)*20px)-6px)_20px_-5px]
                        grid aspect-[0.718] rounded-[30px] relative mix-blend-color-dodge bg-blend-color-dodge transform-gpu backface-hidden overflow-hidden transition-transform duration-1000 ease-out group-hover:transition-none group-hover:[transform:translateZ(0)_rotateX(var(--rotate-y))_rotateY(var(--rotate-x))]"
                    style={{
                        animation: 'glow-bg 12s linear infinite'
                    }}
                >
                    <div className="absolute inset-0 bg-[image:var(--inner-gradient)] bg-[rgba(0,0,0,0.2)] grid place-items-center">
                        {/* Shine Effect */}
                        <div
                            className="hidden md:block pc-shine col-start-1 row-start-1 w-full h-full mask-[image:var(--icon)] mask-[mode:luminance] mask-repeat mask-[size:150%] transition-[filter] duration-800 ease-out group-hover:brightness-[0.85] group-hover:contrast-[1.5] group-hover:saturate-[0.5] group-hover:[animation-play-state:paused] mix-blend-color-dodge z-[3] absolute inset-0 bg-transparent bg-cover bg-center overflow-hidden translate-z-[1px]"
                            style={{
                                maskPosition: 'top calc(200% - (var(--background-y) * 5)) left calc(100% - var(--background-x))',
                                filter: 'brightness(0.66) contrast(1.33) saturate(0.33) opacity(0.5)',
                                animation: 'holo-bg 18s linear infinite',
                                backgroundImage: `
                                    repeating-linear-gradient(0deg, var(--sunpillar-1) 5%, var(--sunpillar-2) 10%, var(--sunpillar-3) 15%, var(--sunpillar-4) 20%, var(--sunpillar-5) 25%, var(--sunpillar-6) 30%, var(--sunpillar-1) 35%),
                                    repeating-linear-gradient(-45deg, #0e152e 0%, hsl(180, 10%, 60%) 3.8%, hsl(180, 29%, 66%) 4.5%, hsl(180, 10%, 60%) 5.2%, #0e152e 10%, #0e152e 12%),
                                    radial-gradient(farthest-corner circle at var(--pointer-x) var(--pointer-y), hsla(0, 0%, 0%, 0.1) 12%, hsla(0, 0%, 0%, 0.15) 20%, hsla(0, 0%, 0%, 0.25) 120%)
                                `,
                                backgroundPosition: '0 var(--background-y), var(--background-x) var(--background-y), center',
                                backgroundBlendMode: 'color, hard-light',
                                backgroundSize: '500% 500%, 300% 300%, 200% 200%'
                            }}
                        >
                            {/* Shine Before (Gradient) */}
                            <div
                                className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-800 ease-out group-hover:opacity-100"
                                style={{
                                    backgroundImage: `
                                    linear-gradient(45deg, var(--sunpillar-4), var(--sunpillar-5), var(--sunpillar-6), var(--sunpillar-1), var(--sunpillar-2), var(--sunpillar-3)),
                                    radial-gradient(circle at var(--pointer-x) var(--pointer-y), hsl(0, 0%, 70%) 0%, hsla(0, 0%, 30%, 0.2) 90%)
                                `,
                                    backgroundSize: '250% 250%, 100% 100%, 220px 220px',
                                    backgroundPosition: 'var(--pointer-x) var(--pointer-y), center, calc(var(--pointer-x) * 0.01) calc(var(--pointer-y) * 0.01)',
                                    backgroundBlendMode: 'color-dodge',
                                    filter: 'brightness(calc(2 - var(--pointer-from-center))) contrast(calc(var(--pointer-from-center) + 2)) saturate(calc(0.5 + var(--pointer-from-center)))',
                                    mixBlendMode: 'luminosity'
                                }}
                            />
                            {/* Shine After (Texture) */}
                            <div
                                className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-800 ease-out group-hover:opacity-100"
                                style={{
                                    backgroundPosition: '0 var(--background-y), calc(var(--background-x) * 0.4) calc(var(--background-y) * 0.5), center',
                                    backgroundSize: '200% 300%, 700% 700%, 100% 100%',
                                    mixBlendMode: 'difference',
                                    filter: 'brightness(0.8) contrast(1.5)',
                                    backgroundImage: 'inherit' // Inherits from parent, but simplified for React structure if needed or customized
                                }}
                            />
                        </div>

                        <div
                            className="hidden md:block absolute inset-0 z-[4] col-start-1 row-start-1 w-full h-full overflow-hidden mix-blend-overlay contrast-125 translate-z-[1.1px]"
                            style={{
                                backgroundImage: 'radial-gradient(farthest-corner circle at var(--pointer-x) var(--pointer-y), hsl(20, 100%, 85%) 20%, hsla(15, 60%, 40%, 0.4) 100%)',
                                opacity: '0.6'
                            }}
                        />

                        {/* Content Layer */}
                        <div className="pc-content pc-avatar-content col-start-1 row-start-1 w-full h-full relative z-[5] overflow-visible transform-gpu translate-z-[2px] backface-hidden grid [grid-area:1/-1] rounded-[30px] pointer-events-none">
                            <Image
                                className="avatar w-full h-full absolute inset-0 object-cover object-[center_top] origin-[50%_100%] backface-hidden will-change-transform transition-transform duration-120 ease-out"
                                style={{
                                    transform: 'translateZ(0) scaleY(calc(1 + (var(--pointer-from-top) - 0.5) * 0.02)) scaleX(calc(1 + (var(--pointer-from-left) - 0.5) * 0.01))'
                                }}
                                src={avatarUrl}
                                alt={`${name || 'User'} avatar`}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                priority
                            />
                            {/* Removed backdrop overlay to prevent tinting */}

                            {showUserInfo && (
                                <div className="absolute z-10 flex items-center justify-center gap-2 flex-nowrap bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 w-fit p-2 md:p-[10px_20px] bg-white/10 backdrop-blur-[24px] rounded-full border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] pointer-events-auto">
                                    <div className="flex items-center gap-2 md:gap-3 px-1">
                                        <div className="relative w-7 h-7 md:w-8 md:h-8 lg:w-12 lg:h-12 rounded-full overflow-hidden border border-white/10 shrink-0">
                                            <Image
                                                src={miniAvatarUrl || avatarUrl}
                                                alt={`${name || 'User'} mini avatar`}
                                                fill
                                                className="object-cover"
                                                sizes="48px"
                                            />
                                        </div>
                                        <div className="flex flex-col items-start gap-1.5 ">
                                            <div className="text-sm md:text-sm font-medium text-white/90 leading-none whitespace-nowrap overflow-hidden text-ellipsis">@{handle}</div>
                                            <div className="text-[10px] md:text-sm text-[#c15f3c] leading-none">{status}</div>
                                        </div>
                                    </div>
                                    {(contactHref || onContactClick) && (
                                        contactHref ? (
                                            <div className="glass-button-wrap rounded-full shrink-0">
                                                <Link
                                                    href={contactHref}
                                                    className="glass-button rounded-full px-3 py-2 text-[10px] md:px-4 md:py-3 md:text-xs block"
                                                    aria-label={`Contact ${name || 'user'}`}
                                                >
                                                    <span className="glass-button-text">{contactText}</span>
                                                </Link>
                                                <div className="glass-button-shadow rounded-full"></div>
                                            </div>
                                        ) : (
                                            <div className="glass-button-wrap rounded-full shrink-0">
                                                <button
                                                    className="glass-button rounded-full px-3 py-2 text-[10px] md:px-4 md:py-3 md:text-xs"
                                                    onClick={handleContactClick}
                                                    type="button"
                                                    aria-label={`Contact ${name || 'user'}`}
                                                >
                                                    <span className="glass-button-text">{contactText}</span>
                                                </button>
                                                <div className="glass-button-shadow rounded-full"></div>
                                            </div>
                                        )
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Text Details (Name/Title) */}
                        <div className="pc-content col-start-1 row-start-1 w-full h-full relative z-[5] mix-blend-luminosity overflow-hidden text-center transform-gpu translate-z-[0.1px] grid [grid-area:1/-1] rounded-[30px] pointer-events-none"
                            style={{
                                transform: 'translate3d(0, 0, 0.1px)'
                            }}
                        >
                            <div className="w-full absolute top-[1.5em] md:top-[2em] lg:top-[1.5em] flex flex-col items-center px-6 z-[20]">
                                <h3 className="font-bold m-0 text-[1.8rem] md:text-[2.5rem] lg:text-[3rem] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-[#c15f3c] drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] bg-[length:100%] [background-position-y:40%] text-center leading-[1.1] whitespace-normal">
                                    {name}
                                </h3>
                                <p className="font-semibold mt-1 md:mt-0 text-sm md:text-base lg:text-lg mx-auto max-w-[90%] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-[#d4734f] drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)] bg-[length:100%] [background-position-y:50%] text-center leading-normal whitespace-normal">
                                    {title}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

// Nuclear Option: Zero-JS Static Card for Mobile/SSR force
export const StaticProfileCard: React.FC<ProfileCardProps> = ({
    avatarUrl = '/shreesh_standing.webp',
    name = 'Sreesanth R',
    title = 'Full Stack Developer',
    handle = 'shreesh',
    status = 'Online',
    showUserInfo = true,
}) => {
    // Hardcoded styles for the "Resting" state without JS variables
    const staticStyle = {
        '--icon': 'none',
        '--inner-gradient': DEFAULT_INNER_GRADIENT,
        '--grain': 'none',
        '--behind-glow-color': 'rgba(193, 95, 60, 0.5)',
        '--behind-glow-size': '25%',
        '--card-radius': '30px',
        '--pointer-x': '50%',
        '--pointer-y': '50%',
        '--background-x': '50%',
        '--background-y': '50%',
        '--pointer-from-center': '0',
        '--pointer-from-left': '0.5',
        '--pointer-from-top': '0.5',
        '--card-opacity': '1', // Force visible on mobile
        '--rotate-x': '0deg',
        '--rotate-y': '0deg',
    } as React.CSSProperties;

    return (
        <div className="relative flex justify-center items-center w-full mx-auto" style={staticStyle}>
            {/* Simplified render structure matching the mobile view of ProfileCard */}
             <div className="relative z-[1] w-full max-w-[85vw] sm:max-w-sm mx-auto">
                <div
                    className="
                        h-[55svh] min-h-[300px] max-h-[420px] 
                        bg-transparent 
                        grid aspect-[0.718] rounded-[30px] relative overflow-hidden mx-auto"
                >
                    <div className="absolute inset-0 bg-[image:var(--inner-gradient)] bg-[rgba(0,0,0,0.2)] grid place-items-center">
                        {/* Mobile has no shine/glow effects, just the image and info */}
                        
                        {/* Content Layer */}
                        <div className="col-start-1 row-start-1 w-full h-full relative z-[5] overflow-visible grid [grid-area:1/-1] rounded-[30px] pointer-events-none">
                            <Image
                                className="avatar w-full h-full absolute inset-0 object-cover object-[center_top] origin-[50%_100%]"
                                src={avatarUrl}
                                alt={`${name || 'User'} avatar`}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                priority
                            />

                            {showUserInfo && (
                                <div className="absolute z-10 flex items-center justify-center bottom-4 left-1/2 -translate-x-1/2 w-auto px-3 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
                                    <div className="flex items-center gap-2">
                                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20 shrink-0">
                                            <Image
                                                src={avatarUrl}
                                                alt="Mini avatar"
                                                fill
                                                className="object-cover"
                                                sizes="32px"
                                            />
                                        </div>
                                        <div className="flex flex-col items-start gap-0.5">
                                            <div className="text-sm font-semibold text-white leading-none whitespace-nowrap">@{handle}</div>
                                            <div className="text-xs text-[#c15f3c] leading-none font-medium">{status}</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Name/Title Layer - positioned to overlay on image */}
                         <div className="col-start-1 row-start-1 w-full h-full relative z-[5] overflow-hidden text-center grid [grid-area:1/-1] rounded-[30px] pointer-events-none">
                            <div className="w-full absolute top-[1.5em] flex flex-col items-center px-6 z-[20]">
                                <h3 className="font-bold m-0 text-[1.8rem] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] text-center leading-[1.1] whitespace-normal">
                                    {name}
                                </h3>
                                <p className="font-semibold mt-1 text-sm mx-auto max-w-[90%] text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] text-center leading-normal whitespace-normal">
                                    {title}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProfileCard = React.memo(ProfileCardComponent);
export default ProfileCard;
