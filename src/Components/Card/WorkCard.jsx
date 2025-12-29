import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import myStyle from "./card.module.css";
import { useRef } from "react";

export default function WorkCard({ data }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 40%", "end 20%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 1]);

  return (
    <motion.div
      ref={ref}
      className={myStyle.workCard}
      style={{ scale, opacity }}
      transition={{ type: "spring", stiffness: 100, damping: 10 }}
    >
      <img src={data.image} className={myStyle.workCardImage} />

      <Link to={`/details/${data.id}`} className={myStyle.workCardName}>
        <h2 className={myStyle.workCardHeading}>{data.name}</h2>
      </Link>
    </motion.div>
  );
}
