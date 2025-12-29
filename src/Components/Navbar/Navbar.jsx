import myStyle from "./navbar.module.css";
import Container from "../Container/Container";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../../Data/data";
import NavButton from "../Button/NavButton";
import { TbMenu3 } from "react-icons/tb";
import { useState } from "react";
import { useEffect } from "react";

export default function Navbar() {
  const location = useLocation();

  const [toggle, setToggle] = useState(false);

  // nav link color according to pages
  const bgPages = ["/works", "/contact", "/details", "/about"];

  const isWhiteLink = bgPages.some((path) =>
    location.pathname.startsWith(path)
  );

  useEffect(() => {
    if (toggle) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [toggle]);

  return (
    <nav
      className={`${myStyle.navBar} ${isWhiteLink ? myStyle.navBarWhite : ""}`}
    >
      <Container>
        <div className={myStyle.navInner}>
          {/* nav logo */}
          <div className={myStyle.logoArea}>
            <Link to="/" className={myStyle.logoMain}>
              Zora
            </Link>

            <button
              className={myStyle.navToggle}
              onClick={() => setToggle((prev) => !prev)}
            >
              <TbMenu3 />
            </button>
          </div>

          <div
            className={`${myStyle.navContent} ${
              toggle ? myStyle.navContentShow : ""
            }`}
          >
            {/* nav list */}
            <ul className={myStyle.navList}>
              {navLinks?.length > 0 &&
                navLinks.map((item, index) => {
                  return (
                    <li
                      className={myStyle.navItem}
                      key={item.name || index}
                      onClick={() => setToggle(false)}
                    >
                      {item.name === "Contact Us" ? (
                        // nav contact us button
                        <NavButton isWhiteLink={isWhiteLink} url={item.path}>
                          {item.name}
                        </NavButton>
                      ) : (
                        // nav links
                        <Link to={item.path} className={myStyle.navLink}>
                          {item.name}
                        </Link>
                      )}
                    </li>
                  );
                })}
            </ul>
          </div>
        </div>
      </Container>
    </nav>
  );
}
