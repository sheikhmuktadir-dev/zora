import myStyle from "./about.module.css";
import Container from "../../Components/Container/Container";
import { teamData } from "../../Data/data";
import TeamCard from "../../Components/Card/TeamCard";

export default function AboutTeam() {
  return (
    <section className={myStyle.aboutTeamSection}>
      <Container>
        <div className={myStyle.aboutTeamArea}>
          {teamData?.length > 0 ? (
            teamData.map((list, index) => (
              <TeamCard data={list} index={index} key={list.id || index} />
            ))
          ) : (
            <p style={{ textAlign: "center" }}>Team Not Found</p>
          )}
        </div>
      </Container>
    </section>
  );
}
