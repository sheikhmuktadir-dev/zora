import myStyle from "./card.module.css";
import { motion } from "framer-motion";

export default function TeamCard({ data, index }) {
  const slideDirection = index % 2 === 0 ? 100 : -100;

  const cardVariants = {
    hidden: { opacity: 0, x: slideDirection },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className={myStyle.teamCard}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
    >
      <img src={data.image} className={myStyle.teamCardImage} />
      <div className={myStyle.teamCardFlex}>
        <h6 className={myStyle.teamCardText}>{data.name}</h6>
        <h6 className={myStyle.teamCardText}>{data.role}</h6>
      </div>
    </motion.div>
  );
}
