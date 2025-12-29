import myStyle from "./home.module.css";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function LetsBuild() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end end"],
  });

  const size = useTransform(scrollYProgress, [0, 1], ["0px", "3500px"]);
  const radius = useTransform(scrollYProgress, [0, 1], ["100%", "50%"]);

  return (
    <section ref={sectionRef} className={myStyle.letsBuildSection}>
      <div className={myStyle.letsBuildContent}>
        <div className={myStyle.letsBuildHeading}>
          Let’s build design together
        </div>
      </div>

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
