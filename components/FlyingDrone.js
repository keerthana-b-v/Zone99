"use client";
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom'; // 1. Import Portal
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FlyingDrone = () => {
    const droneRef = useRef(null);
    const ctxRef = useRef(null);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        // Wait for DOM to be fully painted
        const timer = setTimeout(() => setIsReady(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!isReady) return;

        const planFlight = () => {
            const startEl = document.getElementById('hero-drone-start');
            const endEl = document.getElementById('drone-end-target');
            const drone = droneRef.current;

            if (!startEl || !endEl || !drone) return;

            // Clean up previous context
            if (ctxRef.current) ctxRef.current.revert();

            // Hard Reset to ensure clean measurements
            gsap.set(drone, { clearProps: "all" });

            ctxRef.current = gsap.context(() => {
                ScrollTrigger.refresh();

                const startRect = startEl.getBoundingClientRect();
                const endRect = endEl.getBoundingClientRect();

                const aspectRatio = (drone.naturalWidth / drone.naturalHeight) || 1.5;
                const widthMultiplier = 1.0; // Precise match with the target card

                // --- MATH: GLOBAL COORDINATES ---
                // Since we are using a Portal, these Global Coordinates 
                // will now be 100% accurate, regardless of parent containers.

                // START (Centered)
                const startDroneWidth = startRect.width;
                const startDroneHeight = startDroneWidth / aspectRatio;
                const startX = (startRect.left + window.scrollX) + (startRect.width - startDroneWidth) / 2;
                const startY = (startRect.top + window.scrollY) + (startRect.height - startDroneHeight) / 2;

                // END (Centered)
                const finalWidth = endRect.width * widthMultiplier;
                const finalHeight = finalWidth / aspectRatio;
                const finalX = (endRect.left + window.scrollX) + (endRect.width - finalWidth) / 2;
                const finalY = ((endRect.top + window.scrollY) + (endRect.height - finalHeight) / 2) - 15; // Shift up slightly

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: "body",
                        start: "top top",
                        endTrigger: "#drone-end-target",
                        end: "center center",
                        scrub: 1,
                        invalidateOnRefresh: true,
                    }
                });

                tl.fromTo(drone,
                    {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        x: startX,
                        y: startY,
                        width: startDroneWidth,
                        height: startDroneHeight,
                        zIndex: 9999, // High Z-Index to stay on top
                        visibility: 'visible',
                        transformOrigin: "center center"
                    },
                    {
                        x: finalX,
                        y: finalY,
                        width: finalWidth,
                        height: finalHeight,
                        ease: "none",
                        immediateRender: true
                    }
                );
            });
        };

        planFlight();

        let resizeTimer;
        const handleResize = () => {
            // 1. Hide immediately to prevent visual glitches during resize
            if (droneRef.current) gsap.set(droneRef.current, { opacity: 0 });

            clearTimeout(resizeTimer);

            // 2. Wait for layout to settle (300ms)
            resizeTimer = setTimeout(() => {
                // 3. Revert context first to clear old ScrollTriggers that might interfere
                if (ctxRef.current) ctxRef.current.revert();

                // 4. Force a global ScrollTrigger refresh to ensure the page layout is up-to-date
                ScrollTrigger.refresh(true);

                // 5. Use requestAnimationFrame to ensure we measure *after* the browser has repainted the new layout
                requestAnimationFrame(() => {
                    planFlight();
                    if (droneRef.current) gsap.to(droneRef.current, { opacity: 1, duration: 0.2 });
                });
            }, 500); // Increased delay to be safe
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("orientationchange", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("orientationchange", handleResize);
            if (ctxRef.current) ctxRef.current.revert();
            clearTimeout(resizeTimer);
        };

    }, [isReady]);

    if (!isReady) return null;

    // 2. THE PORTAL: Render this image directly into the <body> tag
    // This removes it from any relative containers that were breaking your math.
    return createPortal(
        <img
            ref={droneRef}
            src="/images/drone2.png"
            alt="Flying Drone"
            style={{
                position: 'absolute',
                visibility: 'hidden',
                pointerEvents: 'none',
                filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.3))',
                objectFit: 'contain'
            }}
        />,
        document.body // Target destination
    );
};

export default FlyingDrone;