import Container from "../Container";
import { academyAdvantages } from "../../Mock/data.js";

const SectionAcademyAdvantages = () => {
  return (
    <section className="section-academy-advantages">
      <Container>
        <div className="section-academy-advantages-inner">
          <div className="section-academy-advantages-head">
            <h2 className="section-academy-advantages-title">What Makes Us Different?</h2>
            <p className="section-academy-advantages-description">
              Discover the main features that distinguish us from other courses
            </p>
          </div>
          <div className="section-academy-advantages-cards-list">
            {academyAdvantages.map(({ id, title, description }) => {
              return (
                <div className="section-academy-advantages-card" key={id}>
                  <span className="section-academy-advantages-card-number">{id}</span>
                  <h4 className="section-academy-advantages-card-title">{title}</h4>
                  <p className="section-academy-advantages-description">{description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionAcademyAdvantages;