import myStyle from "./testimonials.module.css";
import Container from "../Container/Container";
import { clientData } from "../../Data/data";
import TestimonialCard from "../Card/TestimonialCard";
import { motion } from "framer-motion";

export default function Testimonials() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.5 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <section className={myStyle.testimonialSection}>
      <Container>
        <div className={myStyle.testimonialHeading}>
          <h2>Testimonials from our clients</h2>
        </div>

        <div className={myStyle.testimonialCardGrid}>
          {clientData?.length > 0 ? (
            clientData.map((list, index) => (
              <motion.div
                key={list.id || index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                transition={{ delay: index * 0.2 }}
              >
                <TestimonialCard data={list} />
              </motion.div>
            ))
          ) : (
            <p style={{ textAlign: "center" }}>No Reviews Found</p>
          )}
        </div>
      </Container>
    </section>
  );
}
