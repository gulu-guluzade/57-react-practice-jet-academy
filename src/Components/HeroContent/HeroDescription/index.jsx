import { heroDescription } from "../../../Mock/data";

const HeroDescription = () => {
  return (
    <div className="hero-description">
      {heroDescription.map(({ id, text }) => {
        return <p key={id} className={"hero-description-text-" + id}>{text}</p>;
      })}
    </div>
  );
};

export default HeroDescription;
