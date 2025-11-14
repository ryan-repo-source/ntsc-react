import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Context } from "../context/context";
import Loader from "../components/Loader";

gsap.registerPlugin(ScrollTrigger);

function Gallery() {
    const { getgelleryData, cmsGellery, language } = Context();

    // Fetch gallery data
    useEffect(() => {
        getgelleryData();
    }, [language]);

    const canvasRef = useRef(null);
    const galleryRef = useRef(null);
    const gsapTimeline = useRef(null);

    // Canvas animation
    useEffect(() => {
        if (!canvasRef.current) {
            console.error("Canvas element not found");
            return;
        }

        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");

        if (!context) {
            console.error("Canvas context not available");
            return;
        }

        let animationFrameId;
        let time = 0;

        const color = (x, y, r, g, b) => {
            context.fillStyle = `rgb(${r}, ${g}, ${b})`;
            context.fillRect(x * 10, y * 10, 10, 10); // Adjust for scaling
        };

        const R = (x, y, time) => Math.floor(192 + 64 * Math.cos((x * x - y * y) / 300 + time));
        const G = (x, y, time) =>
            Math.floor(192 + 64 * Math.sin((x * x * Math.cos(time / 4) + y * y * Math.sin(time / 3)) / 300));
        const B = (x, y, time) =>
            Math.floor(
                192 +
                64 *
                Math.sin(5 * Math.sin(time / 9) + ((x - 100) * (x - 100) + (y - 100) * (y - 100)) / 1100)
            );

        const startAnimation = () => {
            context.clearRect(0, 0, canvas.width, canvas.height);

            for (let x = 0; x <= 30; x++) {
                for (let y = 0; y <= 30; y++) {
                    color(x, y, R(x, y, time), G(x, y, time), B(x, y, time));
                }
            }

            time += 0.03;
            animationFrameId = requestAnimationFrame(startAnimation);
        };

        startAnimation();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [cmsGellery]); // No dependencies needed; runs once after the component mounts

    // GSAP animation
    useEffect(() => {
        if (!cmsGellery || !cmsGellery.gallery_slider || window.innerWidth <= 767) return;

        const galleryItems = gsap.utils.toArray(".gallery > div");
        gsapTimeline.current = gsap.timeline({
            scrollTrigger: {
                trigger: ".gallery",
                pin: true,
                start: "top top",
                end: `${galleryItems.length * 80}%`,
                scrub: 1,
            },
        });

        gsapTimeline.current.to(galleryItems, {
            scale: (index) => (index === galleryItems.length - 1 ? 1 : 3),
            x: (index) =>
                index === galleryItems.length - 1
                    ? "5vw"
                    : index % 2 === 0
                        ? "-100vw"
                        : "110vw",
            y: (index) => (index === galleryItems.length - 1 ? "10vh" : "60vh"),
            stagger: 0.2,
            ease: "power1.in",
        });

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, [cmsGellery]);

    if (!cmsGellery) {
        return <Loader />
    }

    return (
        <div>
            <section className="inn-banner gall-ban">
                <div className="container">
                    <div className="row">
                        <div className="col-xs-12 col-sm-6 col-md-12 align-self-center">
                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                <h1>Gallery</h1>
                                <ul className="scroll-down">
                                    <li>
                                        <img src="images/scroll1.png" className=" imgm1" />
                                    </li>
                                    <li>
                                        <img src="images/scroll1.png" className=" imgm2" />
                                    </li>
                                    <li>
                                        <img src="images/scroll1.png" className=" imgm3" />
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="gallery" ref={galleryRef}>
                {cmsGellery.gallery_slider.map((sldr, index) => (
                    <div key={index}>
                        <img src={sldr.image} alt={sldr.title} />
                        <h3>{sldr.title}</h3>
                    </div>
                ))}
            </section>
            <div className="can-par">
                <canvas id="canvas" ref={canvasRef}></canvas>
            </div>
        </div>
    );
}

export default Gallery;
