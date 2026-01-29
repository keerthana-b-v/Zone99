"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);
    const headlineRef = useRef(null);
    const subheadlineRef = useRef(null);
    const btnRef = useRef(null);

    // We keep this ref to track the launchpad
    const startRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        // 1. ENTRY ANIMATIONS (Text & Button Only)
        // Note: We removed the Drone Entry Animation. 
        // The Launchpad must remain static so the Flying Drone can measure it accurately.
        tl.fromTo(sectionRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1 }
        )
            .fromTo([headlineRef.current, subheadlineRef.current, btnRef.current],
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" },
                "-=0.5"
            );

        // 2. PARALLAX (Optional)
        // We animate the text opacity on scroll, but NOT the drone launchpad.
        gsap.to(contentRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            },
            y: 100,
            opacity: 0.8,
        });

    }, []);

    return (
        <section ref={sectionRef} className={styles.heroSection}>
            <div ref={contentRef} className={styles.content}>
                <h1 ref={headlineRef} className={styles.headline}>
                    EXPLORE<br />THE UNSEEN.
                </h1>
                <h2 ref={subheadlineRef} className={styles.subheadline}>
                    NO FULL STOP<br />FOR GADGETS!
                </h2>
                <div ref={btnRef} className={styles.shopButton}>
                    SHOP NOW
                </div>
            </div>

            {/* --- THE LAUNCHPAD --- */}
            {/* 1. We use a real IMG tag so dimensions match perfectly. */}
            <img
                ref={startRef}
                id="hero-drone-start" // The Portal Drone looks for this ID
                src="/images/drone2.png"
                alt="Hero Drone Placeholder"
                className={styles.dronePlaceholder} // Use your existing styles for positioning

                // 2. CLOAKING MODE: 
                // We set opacity to 0. It takes up space in the DOM, 
                // but the User only sees the "Portal Drone" sitting on top of it.
                style={{ opacity: 0 }}
            />
        </section>
    );
};

export default Hero;