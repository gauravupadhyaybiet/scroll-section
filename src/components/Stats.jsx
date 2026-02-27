import { useEffect, useRef } from "react";
import gsap from "gsap";

const Stats = () => {

  const statsRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      statsRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        delay: 0.5,
        stagger: 0.3,
        duration: 0.8,
        ease: "power3.out"
      }
    );
  }, []);

  return (
    <div ref={statsRef} className="row mt-5 justify-content-center">

      <div className="col-md-3">
        <h2 className="fw-bold">92%</h2>
        <p className="text-secondary">Customer Satisfaction</p>
      </div>

      <div className="col-md-3">
        <h2 className="fw-bold">75%</h2>
        <p className="text-secondary">Growth Rate</p>
      </div>

      <div className="col-md-3">
        <h2 className="fw-bold">60%</h2>
        <p className="text-secondary">Efficiency Boost</p>
      </div>

    </div>
  );
};

export default Stats;
