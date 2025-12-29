import myStyle from "./home.module.css";
import Container from "../../Components/Container/Container";
import { serviceData } from "../../Data/data";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  useAnimation,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";

function ServiceItem({ index, title, scrollYProgress, active, onEnter }) {
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? [-120, 0] : [120, 0]
  );

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.li style={{ x, opacity }} onMouseEnter={onEnter}>
      <div
        className={`${myStyle.serviceLargeText} ${
          active ? myStyle.serviceLargeTextActive : ""
        }`}
      >
        {title}
      </div>
    </motion.li>
  );
}

export default function Service() {
  const [indexImage, setIndexImage] = useState(serviceData.length > 0 ? 0 : "");

  const words = ["Design", "®", "Agency"];

  const containerRef = useRef(null);
  const controls = useAnimation();

  useEffect(() => {
    const width = containerRef.current.scrollWidth / 2;

    controls.start({
      x: -width,
      transition: {
        duration: 30,
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, []);

  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["0 0.9", "0 0"],
  });

  return (
    <section className={myStyle.serviceSection}>
      {/* ===== Slider Text ===== */}
      <motion.div
        ref={containerRef}
        animate={controls}
        style={{
          display: "flex",
          gap: "8vw",
          width: "max-content",
        }}
      >
        {[...words, ...words].map((t, i) => (
          <h1 key={i} className={myStyle.serviceSliderText}>
            {t}
          </h1>
        ))}
      </motion.div>

      <Container>
        <div className={myStyle.serviceSectionContent}>
          <div className="headingCenter">
            <h5>Services</h5>
          </div>

          <div className={myStyle.serviceCenterBox}>
            {/* ===== Image Preview ===== */}
            {serviceData?.length > 0 && (
              <div className={myStyle.serviceImageWrapper}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={indexImage}
                    src={serviceData[indexImage]?.image}
                    className={myStyle.serviceCenterImage}
                    initial={{ scale: 0.5, opacity: 0, y: "-50%", rotate: -25 }}
                    animate={{ scale: 1, opacity: 1, y: "-50%", rotate: -25 }}
                    exit={{ scale: 0.5, opacity: 0, y: "-50%", rotate: -25 }}
                    transition={{ duration: 0.5 }}
                  />
                </AnimatePresence>
              </div>
            )}

            {/* ===== List ===== */}
            <motion.ul ref={listRef} className={myStyle.serviceCenterList}>
              {serviceData?.length > 0 ? (
                serviceData.map((list, index) => (
                  <ServiceItem
                    key={index}
                    index={index}
                    title={list.title}
                    scrollYProgress={scrollYProgress}
                    active={indexImage === index}
                    onEnter={() => setIndexImage(index)}
                  />
                ))
              ) : (
                <p style={{ color: "#fff" }}>No Services Found</p>
              )}
            </motion.ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
