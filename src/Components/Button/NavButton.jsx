import { Link } from "react-router-dom";
import myStyle from "./button.module.css";

export default function NavButton({ children, url, isWhiteLink }) {
  return (
    <Link
      to={url}
      className={`${myStyle.navButton} ${
        isWhiteLink ? myStyle.navButtonDark : ""
      }`}
    >
      {children}
    </Link>
  );
}
