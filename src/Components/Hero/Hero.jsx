import { motion, useScroll, useTransform } from "framer-motion";
import myStyle from "./hero.module.css";
import Container from "../Container/Container";
import { heroData } from "../../Data/data";
import heroImage from "/images/hero/hero.png";
import { useState, useEffect } from "react";

export default function Hero() {
  // when scroll down hero bg change
  const { scrollY } = useScroll();

  const [blendMode, setBlendMode] = useState("luminosity");

  useEffect(() => {
    return scrollY.on("change", (y) => {
      setBlendMode(y > 800 ? "normal" : "luminosity");
    });
  }, [scrollY]);

  // hero bg animation
  const bgColor = useTransform(scrollY, [0, 800], ["rgb(29, 24, 128)", "#000"]);

  // hero image animation
  const imgScale = useTransform(scrollY, [0, 1500], [1, 1.4]);

  // hero text animation
  const textScale = useTransform(scrollY, [0, 1500], [1, 0.6]);

  const {
    heading = "Zora",
    subheading = "Design Agency®",
    image = heroImage,
  } = heroData;

  return (
    <div className={myStyle.heroMainWrapper}>
      <div className={myStyle.heroSectionWrapper}>
        <motion.section
          className={myStyle.heroSection}
          style={{ backgroundColor: bgColor }}
        >
          <Container>
            <div className={myStyle.heroInner}>
              {/* hero main center image */}
              <motion.img
                src={image}
                alt="hero image"
                className={myStyle.heroImage}
                style={{
                  scale: imgScale,
                  mixBlendMode: blendMode,
                }}
              />

              {/* hero behind image blur bg */}
              <div className={myStyle.heroBlur}></div>

              <div className={myStyle.heroTextMain}>
                {/* hero large heading */}
                <motion.div
                  style={{ scale: textScale }}
                  className={myStyle.heroLargeText}
                >
                  {heading}
                </motion.div>

                {/* hero sub heading */}
                <h4 className={myStyle.heroSmallText}>{subheading}</h4>
              </div>
            </div>
          </Container>
        </motion.section>
      </div>
    </div>
  );
}
