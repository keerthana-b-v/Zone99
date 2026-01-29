// "use client";
// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import styles from './Products.module.css';

// gsap.registerPlugin(ScrollTrigger);

// const productsData = [
//     {
//         id: 1,
//         title: "PHANTOM X",
//         subtitle: "AERIAL MASTER",
//         image: "/images/drone2.png",
//         isDroneTarget: true,
//         price: "$1,299"
//     },
//     {
//         id: 2,
//         title: "OSMO POCKET",
//         subtitle: "STEADY CAM",
//         image: "/images/drone2.png", // Using placeholder, assuming same styled image for now
//         isDroneTarget: false,
//         price: "$349"
//     },
//     {
//         id: 3,
//         title: "FPV GOGGLES",
//         subtitle: "IMMERSIVE VIEW",
//         image: "/images/drone2.png",
//         isDroneTarget: false,
//         price: "$599"
//     },
//     {
//         id: 4,
//         title: "AERO LENS",
//         subtitle: "PRO OPTICS",
//         image: "/images/drone2.png",
//         isDroneTarget: false,
//         price: "$299"
//     }
// ];

// const Products = () => {
//     const sectionRef = useRef(null);
//     const cardsRef = useRef([]);

//     useEffect(() => {
//         const ctx = gsap.context(() => {
//             gsap.fromTo(cardsRef.current,
//                 { y: 100, opacity: 0 },
//                 {
//                     y: 0,
//                     opacity: 1,
//                     duration: 0.8,
//                     stagger: 0.2, // Stagger effect for one-by-one appearance
//                     ease: "power3.out",
//                     scrollTrigger: {
//                         trigger: sectionRef.current,
//                         start: "top 75%",
//                         end: "bottom 20%",
//                         toggleActions: "play none none reverse",
//                     }
//                 }
//             );
//         }, sectionRef);

//         return () => ctx.revert();
//     }, []);

//     const addToRefs = (el) => {
//         if (el && !cardsRef.current.includes(el)) {
//             cardsRef.current.push(el);
//         }
//     };

//     return (
//         <section ref={sectionRef} className={styles.section}>
//             <div className={styles.container}>
//                 <div className={styles.header}>
//                     <h2 className={styles.sectionTitle}>FEATURED PRODUCTS</h2>
//                     <p className={styles.sectionSubtitle}>Discover our latest aerial technology</p>
//                 </div>

//                 <div className={styles.grid}>
//                     {productsData.map((product) => (
//                         <div key={product.id} ref={addToRefs} className={styles.card}>
//                             <div className={styles.imageWrapper}>
//                                 <img
//                                     id={product.isDroneTarget ? "drone-end-target" : undefined}
//                                     src={product.image}
//                                     alt={product.title}
//                                     className={styles.productImage}
//                                     style={product.isDroneTarget ? { opacity: 0 } : {}}
//                                 />
//                                 <div className={styles.overlay}></div>
//                             </div>
//                             <div className={styles.content}>
//                                 <span className={styles.subtitle}>{product.subtitle}</span>
//                                 <h3 className={styles.title}>{product.title}</h3>
//                                 <div className={styles.footer}>
//                                     <span className={styles.price}>{product.price}</span>
//                                     <button className={styles.button}>
//                                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Products;

"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Products.module.css';

gsap.registerPlugin(ScrollTrigger);

const productsData = [
    {
        id: 1,
        title: "PHANTOM X",
        subtitle: "AERIAL MASTER",
        image: "/images/drone2.png",
        // This flag tells the Drone "LAND HERE"
        isDroneTarget: true,
        price: "$1,299"
    },
    {
        id: 2,
        title: "OSMO POCKET",
        subtitle: "STEADY CAM",
        image: "/images/drone2.png",
        isDroneTarget: false,
        price: "$349"
    },
    {
        id: 3,
        title: "FPV GOGGLES",
        subtitle: "IMMERSIVE VIEW",
        image: "/images/drone2.png",
        isDroneTarget: false,
        price: "$599"
    },
    {
        id: 4,
        title: "AERO LENS",
        subtitle: "PRO OPTICS",
        image: "/images/drone2.png",
        isDroneTarget: false,
        price: "$299"
    }
];

const Products = () => {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    // Clear refs on re-render to prevent duplicates
    cardsRef.current = [];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                // Filter out nulls just in case
                cardsRef.current.filter(Boolean),
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        end: "bottom 20%",
                        toggleActions: "play none none reverse",
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const addToRefs = (el) => {
        if (el && !cardsRef.current.includes(el)) {
            cardsRef.current.push(el);
        }
    };

    return (
        <section ref={sectionRef} className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.sectionTitle}>FEATURED PRODUCTS</h2>
                    <p className={styles.sectionSubtitle}>Discover our latest aerial technology</p>
                </div>

                <div className={styles.grid}>
                    {productsData.map((product) => (
                        <div key={product.id} ref={addToRefs} className={styles.card}>

                            {/* IMAGE WRAPPER 
                                We add 'position: relative' here to ensure the layout remains stable 
                                even when the drone lands.
                            */}
                            <div className={styles.imageWrapper} style={{ position: 'relative' }}>
                                <img
                                    // 1. THE TARGET LOCK: Only the drone product gets the ID
                                    id={product.isDroneTarget ? "drone-end-target" : undefined}

                                    src={product.image}
                                    alt={product.title}
                                    className={styles.productImage}

                                    // 2. THE CLOAKING DEVICE:
                                    // We keep the image in the DOM so it holds the correct width/height,
                                    // but we make it invisible so the Flying Drone can take its place.
                                    style={product.isDroneTarget ? { opacity: 0 } : {}}
                                />
                                <div className={styles.overlay}></div>
                            </div>

                            <div className={styles.content}>
                                <span className={styles.subtitle}>{product.subtitle}</span>
                                <h3 className={styles.title}>{product.title}</h3>
                                <div className={styles.footer}>
                                    <span className={styles.price}>{product.price}</span>
                                    <button className={styles.button}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
