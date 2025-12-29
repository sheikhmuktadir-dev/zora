import myStyle from "./about.module.css";
import Container from "../../Components/Container/Container";
import aboutImage from "/images/other/about.webp";
import { aboutData } from "../../Data/data";

export default function AboutTop() {
  const {
    headingLarge = "We’re a design and motion studio focused on creating bold visuals and dynamic brand experiences.",
    image = aboutImage,
  } = aboutData;
  return (
    <section className={myStyle.aboutTopSection}>
      <Container>
        <div className="headingCenter">
          <h5>About Zora</h5>
        </div>

        <div className={myStyle.aboutTopContent}>
          <h2 className={myStyle.aboutTopHeading}>{headingLarge}</h2>
          <img
            src={image}
            alt="about image"
            className={myStyle.aboutTopImage}
          />
        </div>
      </Container>
    </section>
  );
}
