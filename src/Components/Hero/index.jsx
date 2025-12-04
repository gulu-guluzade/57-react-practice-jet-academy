import Container from "../Container";
import Badge from "../Badge";
import HeroTitle from "../HeroContent/HeroTitle";
import HeroDescription from "../HeroContent/HeroDescription";
import ButtonLink from "../ButtonLink";
import Frame from "../Frame";

const Hero = ({ children }) => {
  return (
    <section className="hero">
      <Container>
        <div className="hero-inner">
          <Badge contentText={"#yaratmağabaşla"} imgSrc={"../../../public/icons/compass.png"} imgAlt={"compass"} />
          <HeroTitle simpleText={"Welcome"} highlightText={"to JET Academy!"} />
          <HeroDescription />
          <ButtonLink contentText={"course areas"} href={"#"} />
          <Frame src={"../../../public/images/boy.webp"} />
        </div>
      </Container>
    </section>
  );
};

export default Hero;
