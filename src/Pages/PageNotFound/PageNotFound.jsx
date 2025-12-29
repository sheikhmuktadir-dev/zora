import myStyle from "./notfound.module.css";
import icon from "/images/other/icon.png";

export default function PageNotFound() {
  return (
    <section className={myStyle.notFoundSection}>
      <img src={icon} className={myStyle.notFoundImage} />
      <h2 style={{ color: "#fff" }}>Oops! Page Not Found</h2>
    </section>
  );
}
