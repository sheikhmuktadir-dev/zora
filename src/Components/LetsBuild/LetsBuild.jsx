import myStyle from "./letsbuild.module.css";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import LargeButton from "../Button/LargeButton";

export default function LetsBuild() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end end"],
  });

  // circle size
  const size = useTransform(scrollYProgress, [0, 1.2], ["0px", "4000px"]);

  // circle radius
  const radius = useTransform(scrollYProgress, [0, 1.2], ["100%", "50%"]);

  return (
    <section ref={sectionRef} className={myStyle.letsBuildSection}>
      <div className={myStyle.letsBuildContent}>
        {/* heading */}
        <div className={myStyle.letsBuildHeading}>
          Let’s build design together
        </div>

        {/* button to redirect contact page */}
        <div>
          <LargeButton url="/contact">Connect With Us</LargeButton>
        </div>
      </div>

      {/* black circle */}
      <motion.div
        className={myStyle.letsBuildContentCircle}
        style={{
          width: size,
          height: size,
          borderRadius: radius,
        }}
      />
    </section>
  );
}
