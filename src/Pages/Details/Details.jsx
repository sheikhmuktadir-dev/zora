import { useParams } from "react-router-dom";
import { wordData } from "../../Data/data";
import myStyle from "./details.module.css";
import Container from "../../Components/Container/Container";
import LetsBuild from "../../Components/LetsBuild/LetsBuild";

export default function Details() {
  const { id } = useParams();

  const dataList =
    wordData?.length > 0 && wordData.find((list) => list.id === id);

  return (
    <>
      <section className={myStyle.detailsSection}>
        <Container>
          {dataList ? (
            <div className={myStyle.detailsSectionBox}>
              <div className={myStyle.detailsSectionBoxTop}>
                <h2>{dataList.name}</h2>
                <img src={dataList.image} className={myStyle.detailsImage} />
              </div>
              <div className={myStyle.detailsSectionBoxMain}>
                <h3>{dataList.details}</h3>
              </div>
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3>Project Not Found</h3>
              <p>
                The project you’re looking for may have been moved or deleted.
              </p>
            </div>
          )}
        </Container>
      </section>
      <LetsBuild />
    </>
  );
}
