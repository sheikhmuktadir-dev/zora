import { Link } from "react-router-dom";
import Container from "../Container/Container";
import myStyle from "./footer.module.css";
import { footerData } from "../../Data/data";

export default function Footer() {
  const {
    logo = "Zora",
    copyright = "© 2025 Zora",
    email = "hello@emlyn.com",
    socialLinks = [],
    footerLinks = [],
  } = footerData;

  return (
    <footer className={myStyle.footerMain}>
      <Container>
        <div className={myStyle.footerLinkAreaFlex}>
          {/* footer list */}
          <ul className={myStyle.footerLinkList}>
            {footerLinks?.map((item, index) => {
              return (
                <li key={item.label || index}>
                  {/* footer links */}
                  <Link to={item.path}>
                    <h5>{item.label}</h5>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* footer email */}
          <h5>
            <a href={`mailto:${email}`}>{email}</a>
          </h5>
        </div>

        <div className={myStyle.footerFlex}>
          {/* footer copyright */}
          <h6>{copyright}</h6>

          {/* footer social media area */}
          <div className={myStyle.footerSocialFlex}>
            {socialLinks?.length > 0 &&
              socialLinks.map((list, index) => {
                return (
                  // footer social media links
                  <a href={list?.url} target="_blank" key={list.name || index}>
                    <h6>{list?.name}</h6>
                  </a>
                );
              })}
          </div>
        </div>

        {/* footer large text */}
        <div className={myStyle.footerText}>{logo}</div>
      </Container>
    </footer>
  );
}
