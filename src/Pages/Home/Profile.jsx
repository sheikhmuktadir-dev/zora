import myStyle from "./home.module.css";
import Container from "../../Components/Container/Container";
import { useEffect, useState } from "react";
import { profileContent } from "../../Data/data";

export default function Profile() {
  const {
    mainHeading = "We transform bold ideas into standout brands through strategy, design, and marketing — all seamlessly integrated",
    profileParagraphs = [],
  } = profileContent;

  const [profileExpand, setProfileExpand] = useState(false);

  useEffect(() => {
    const profileHandler = () => {
      setProfileExpand(window.scrollY > window.innerHeight * 3);
    };

    window.addEventListener("scroll", profileHandler);
    return () => window.removeEventListener("scroll", profileHandler);
  }, []);

  return (
    <section
      className={`${myStyle.profileSection} ${
        profileExpand ? myStyle.profileSectionFull : ""
      }`}
    >
      <Container>
        <div className={myStyle.profileTextArea}>
          <div className="headingCenter">
            <h5>About</h5>
          </div>
          <h2 className={myStyle.profileMainText}>{mainHeading}</h2>

          <div className={myStyle.profileFlex}>
            {profileParagraphs?.length > 0 &&
              profileParagraphs.map((list, index) => {
                return (
                  <div
                    key={list.subheading || index}
                    className={myStyle.profileCoverCard}
                  >
                    <h5>{list.subheading}</h5>
                    <p>{list.para}</p>
                  </div>
                );
              })}
          </div>
        </div>
      </Container>
    </section>
  );
}
