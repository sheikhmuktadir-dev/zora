import myStyle from "./card.module.css";
import { IoIosStar } from "react-icons/io";

export default function TestimonialCard({ data }) {
  return (
    <>
      {data.name ? (
        <div className={myStyle.testimonialCard}>
          <div className={myStyle.testimonialCardStar}>
            <IoIosStar />
            <IoIosStar />
            <IoIosStar />
            <IoIosStar />
            <IoIosStar />
          </div>
          <h5 className={myStyle.testimonialCardText}>{data.para}</h5>
          <img src={data.img} className={myStyle.testimonialCardImage} />
          <div className={myStyle.TestimonialCardProfile}>
            <h5>{data.name}</h5>
            <p>{data.designation}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
