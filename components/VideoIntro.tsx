"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import CinematicLayer from "./CinematicLayer";
import styles from "../styles/VideoIntro.module.css";

export default function VideoIntro(): import("react").JSX.Element {
    const mainVideoRef = useRef<HTMLVideoElement>(null);
    const ambientVideoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLElement>(null);

    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const [showSoundHint, setShowSoundHint] = useState(true);

    // ✅ FIXED GSAP ANIMATION BLOCK
    useLayoutEffect(() => {
        if (!containerRef.current) return;

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Initial fade in
        gsap.set(containerRef.current, { opacity: 0 });

        tl.to(containerRef.current, {
            opacity: 1,
            duration: 1.5,
        });

        // Text animation
        tl.fromTo(
            `.${styles.tagline}, .${styles.name}, .${styles.role}`,
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.2,
            },
            "-=0.5"
        );

        // Scroll indicator
        tl.fromTo(
            `.${styles.scrollIndicator}`,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
            },
            "-=0.5"
        );

        // Scroll dot animation
        gsap.to(`.${styles.scrollDot}`, {
            y: 40,
            repeat: -1,
            duration: 1.5,
            ease: "power2.inOut",
        });

        // Sound hint auto-hide
        const hintTimer = setTimeout(() => {
            gsap.to(`.${styles.soundHint}`, {
                opacity: 0,
                duration: 0.5,
                onComplete: () => setShowSoundHint(false),
            });
        }, 5000);

        return () => clearTimeout(hintTimer);
    }, []);

    // 🎮 Video controls
    const togglePlay = () => {
        if (!mainVideoRef.current || !ambientVideoRef.current) return;

        if (isPlaying) {
            mainVideoRef.current.pause();
            ambientVideoRef.current.pause();
        } else {
            mainVideoRef.current.play();
            ambientVideoRef.current.play();
        }

        setIsPlaying(!isPlaying);
    };

    const toggleMute = () => {
        setIsMuted(!isMuted);

        if (showSoundHint) {
            gsap.to(`.${styles.soundHint}`, {
                opacity: 0,
                duration: 0.3,
            });
            setShowSoundHint(false);
        }
    };

    const handleScrollClick = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
        });
    };

    return (
        <section ref={containerRef} className={styles.heroSection}>
            {/* Blurred Ambient Video */}
            <video
                ref={ambientVideoRef}
                src="/avatar-cinematic.mp4"
                className={styles.ambientVideo}
                autoPlay
                muted
                loop
                playsInline
            />

            {/* Main Video */}
            <video
                ref={mainVideoRef}
                src="/avatar-cinematic.mp4"
                className={styles.mainVideo}
                autoPlay
                muted={isMuted}
                loop
                playsInline
            />

            {/* Overlay */}
            <div className={styles.overlay} />

            {/* Three.js Layer */}
            <CinematicLayer />

            {/* Content (IMPORTANT: now using your CSS classes instead of Tailwind mix) */}
            <div className={styles.content}>
                <span className={styles.tagline}>DATA ANALYTICS PORTFOLIO</span>

                <h1 className={styles.name}>
                    GREESHMA <br /> KANCHARLA
                </h1>

                <p className={styles.role}>
                    Aspiring Data Analyst passionate about transforming data into insights.
                </p>
            </div>

            {/* Controls */}
            <div className={styles.controls}>
                {showSoundHint && (
                    <div className={styles.soundHint}>Tap for sound</div>
                )}

                <button
                    onClick={toggleMute}
                    className={styles.controlBtn}
                    aria-label="Toggle sound"
                >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>

                <button
                    onClick={togglePlay}
                    className={styles.controlBtn}
                    aria-label="Play/Pause"
                >
                    {isPlaying ? (
                        <Pause size={20} />
                    ) : (
                        <Play size={20} />
                    )}
                </button>
            </div>

            {/* Scroll */}
            <div
                className={styles.scrollIndicator}
                onClick={handleScrollClick}
            >
                <span className={styles.scrollText}>Discover</span>
                <div className={styles.scrollLine}>
                    <div className={styles.scrollDot} />
                </div>
            </div>
        </section>
    );
}