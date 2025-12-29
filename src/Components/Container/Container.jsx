import myStyle from "./container.module.css";

export default function Container({ children }) {
  return <div className={myStyle.container}>{children}</div>;
}
