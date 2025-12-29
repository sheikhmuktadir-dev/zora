import { Link } from "react-router-dom";
import myStyle from "./button.module.css";

export default function LargeButton({ url, children }) {
  return (
    <Link to={url || "/"} className={myStyle.largeButton}>
      {children}
    </Link>
  );
}
