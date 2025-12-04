const HeroTitle = ({ simpleText, highlightText }) => {
  return (
    <h1 className="hero-title">
      <span>{simpleText}</span>
      <span className="hero-title-highlight">{highlightText}</span>
    </h1>
  );
};

export default HeroTitle;