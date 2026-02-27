import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stats from "./Stats";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {

  const heroRef = useRef();
  const headlineRef = useRef();
  const imageRef = useRef();

  useEffect(() => {

    // 🔹 Headline Load Animation
    gsap.fromTo(
      headlineRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out"
      }
    );

    // 🔹 Smooth Scroll Motion (Like Reference)
    gsap.to(imageRef.current, {
      x: 500,
      y: -120,
      scale: 1.15,
      rotate: 3,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

  }, []);

  const text = "WELCOME ITZFIZZ";

  return (
    <section
      ref={heroRef}
      className="bg-dark text-white text-center position-relative"
      style={{ minHeight: "150vh", paddingTop: "100px" }}
    >

      <div className="container">

        <h1
          ref={headlineRef}
          className="display-3 fw-bold"
          style={{ letterSpacing: "15px" }}
        >
          {text.split("").map((letter, i) => (
            <span key={i} className="d-inline-block">
              {letter}
            </span>
          ))}
        </h1>

        <Stats />

      </div>

      {/* Floating Visual */}
      <img
        ref={imageRef}
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
        className="position-absolute"
        style={{
          width: "400px",
          left: "10%",
          top: "60%",
          transform: "translateY(-50%)"
        }}
      />

    </section>
  );
};

export default Hero;