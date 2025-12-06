import Container from "../Container";
import { teamData } from "../../Mock/data.js";

const SectionTeam = () => {
  return (
    <section className="section-team">
      <Container>
        <div className="section-team-inner">
          <h2 className="section-team-title">Meet Our Team</h2>
          <div className="team-list">
            {teamData.map(({ id, name, role, imgSrc, imgAlt }) => {
              return (
                <div className="team-list-item" key={id}>
                  <div className="team-list-img-wrap">
                    <img src={imgSrc} alt={imgAlt} />
                  </div>
                  <h5>{name}</h5>
                  <p>{role}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionTeam;