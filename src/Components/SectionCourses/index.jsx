import Container from "../Container/index.jsx";
import { coursesCardData } from "../../Mock/data.js";

const SectionCourses = ({ children }) => {
  return (
    <section className="section-courses">
      <Container>
        <div className="courses-cards-list">
          {coursesCardData.map(
            ({
              id,
              title,
              description,
              lessonsPerWeek,
              duration,
              imgSrc,
              imgAlt,
              tags,
            }) => {
              return (
                <div className="courses-card" key={id}>
                  <h4 className="courses-card-title">{title}</h4>
                  <p className="courses-card-description">{description}</p>
                  <p className="courses-card-lessons-per-week">{"Lessons per week: " + lessonsPerWeek}</p>
                  <p className="courses-card-duration">{"Duration: " + duration}</p>
                  <div className="courses-cards-img-wrap">
                    <img src={imgSrc} alt={imgAlt} />
                  </div>
                  <div className="courses-cards-tags-wrap">
                    {tags.map((tag, index) => (
                      <span key={index}>{tag}</span>
                    ))}
                  </div>
                </div>
              );
            }
          )}
        </div>
      </Container>
    </section>
  );
};

export default SectionCourses;