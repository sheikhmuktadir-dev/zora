import myStyle from "./work.module.css";
import Container from "../Container/Container";
import { wordData } from "../../Data/data";
import WorkCard from "../Card/WorkCard";

export default function Work() {
  return (
    <section className={myStyle.workSection}>
      <Container>
        <div className="headingCenter">
          <h5>Featured Works</h5>
        </div>

        <div className={myStyle.workMain}>
          {wordData?.length > 0 ? (
            wordData.map((item, index) => (
              <WorkCard key={item.id || index} data={item} index={index} />
            ))
          ) : (
            <p style={{ textAlign: "center" }}>No Works Found</p>
          )}
        </div>
      </Container>
    </section>
  );
}
