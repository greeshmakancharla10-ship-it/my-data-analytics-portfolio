"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import CinematicLayer from "./CinematicLayer";
import styles from "../styles/VideoIntro.module.css";

export default function VideoIntro() {
    const mainVideoRef = useRef<HTMLVideoElement>(null);
    const ambientVideoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLElement>(null);

    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const [showSoundHint, setShowSoundHint] = useState(true);

    // GSAP Entrance Animations
    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Initial fade in for the whole container
        gsap.set(containerRef.current, { opacity: 0 });
        tl.to(containerRef.current, { opacity: 1, duration: 1.5 });

        // Stagger text reveals
        tl.fromTo(
            `.${styles.tagline}, .${styles.name}, .${styles.role}`,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.2 },
            "-=0.5"
        );

        // Scroll indicator fade
        tl.fromTo(
            `.${styles.scrollIndicator}`,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1 },
            "-=0.5"
        );

        // Pulsing scroll line animation
        gsap.to(`.${styles.scrollDot}`, {
            y: 40,
            repeat: -1,
            duration: 1.5,
            ease: "power2.inOut",
        });

        // Auto-hide sound hint after 5 seconds
        const hintTimer = setTimeout(() => {
            gsap.to(`.${styles.soundHint}`, { opacity: 0, duration: 0.5, onComplete: () => setShowSoundHint(false) });
        }, 5000);

        return () => clearTimeout(hintTimer);
    }, []);

    // Synchronize playing states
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
            gsap.to(`.${styles.soundHint}`, { opacity: 0, duration: 0.3 });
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
            {/* Blurred Ambient Foundation */}
            <video
                ref={ambientVideoRef}
                src={"/avatar-cinematic.mp4.mp4"} // Replace with your video path
                className={styles.ambientVideo}
                autoPlay
                muted
                loop
                playsInline
            />

            {/* Main Sharp Video */}
            <video
                ref={mainVideoRef}
                src={"/avatar-cinematic.mp4.mp4"} // Replace with your video path
                className={styles.mainVideo}
                autoPlay
                muted={isMuted}
                loop
                playsInline
            />

            {/* Lighting and Gradients */}
            <div className={styles.overlay} />

            {/* Three.js Bokeh Layer */}
            <CinematicLayer />

            {/* Content */}
            <div className="relative z-10 max-w-5xl px-8 md:px-16">
                <p className="mb-6 tracking-[0.4em] text-sm uppercase text-gray-300">
                    DATA ANALYTICS PORTFOLIO
                </p>

                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-none text-white">
                    GREESHMA
                    <br />
                    KANCHARLA
                </h1>

                <p className="mt-6 max-w-2xl text-lg md:text-2xl text-gray-300">
                    Aspiring Data Analyst passionate about transforming data into
                    meaningful insights through Power BI, Python, SQL, Excel,
                    Machine Learning, and Data Visualization.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    {[
                        "Power BI",
                        "Python",
                        "SQL",
                        "Excel",
                        "Machine Learning",
                        "Data Analytics",
                        "Data Visualization"
                    ].map((skill) => (
                        <span
                            key={skill}
                            className="rounded-full border border-white/30 px-4 py-2 text-sm text-white"
                        >
                            {skill}
                        </span>
                    ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                    <a
                        href="#projects"
                        className="rounded-full border border-white px-8 py-4 font-semibold text-white"
                    >
                        View Projects
                    </a>

                    <a
                        href="#education"
                        className="rounded-full border border-white px-8 py-4 font-semibold text-white"
                    >
                        Education
                    </a>

                    <a href="#skills" className="text-sm text-white/80 underline">
                        Skills
                    </a>

                    <a href="#contact" className="text-sm text-white/80 underline">
                        Contact
                    </a>
                </div>
            </div>

            {/* Glassmorphic Media Controls */}
            <div className={styles.controls}>
                {showSoundHint && (
                    <div className={styles.soundHint}>Tap for sound</div>
                )}
                <button onClick={toggleMute} className={styles.controlBtn} aria-label="Toggle sound">
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <button onClick={togglePlay} className={styles.controlBtn} aria-label="Play/Pause">
                    {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                </button>
            </div>

            {/* Scroll Indicator */}
            <div className={styles.scrollIndicator} onClick={handleScrollClick}>
                <span className={styles.scrollText}>Discover</span>
                <div className={styles.scrollLine}>
                    <div className={styles.scrollDot} />
                </div>
            </div>
        </section >
    );
}
