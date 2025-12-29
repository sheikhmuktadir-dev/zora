import myStyle from "./contact.module.css";
import Container from "../../Components/Container/Container";
import { contactData } from "../../Data/data";
import contactImage from "/images/other/contact.webp";

export default function ContactBox() {
  return (
    <section className={myStyle.contactSection}>
      <Container>
        <div className="headingCenter">
          <h5>Contact</h5>
        </div>

        <div className={myStyle.contactArea}>
          <div className={myStyle.contactAreaTextFlex}>
            {contactData?.length > 0 ? (
              contactData.map((list, index) => {
                return (
                  <div
                    className={myStyle.contactAreaText}
                    key={list.role || index}
                  >
                    <h4>{list.role}</h4>

                    {list.type === "address" ? (
                      <h5 className={myStyle.contactText}>{list.location}</h5>
                    ) : (
                      <h5 className={myStyle.contactText}>
                        <a href={`mailto:${list.email}`}>{list.email}</a>
                      </h5>
                    )}
                  </div>
                );
              })
            ) : (
              <p>No Contact Found</p>
            )}
          </div>
          <img
            src={contactImage}
            alt="contact girl image"
            className={myStyle.contactImage}
          />
        </div>
      </Container>
    </section>
  );
}
