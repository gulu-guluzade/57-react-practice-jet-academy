const Badge = ({ imgSrc, imgAlt, contentText }) => {
  return (
    <div className="badge">
      <img src={imgSrc} alt={imgAlt} />
      <span>{contentText}</span>
    </div>
  );
};

export default Badge;
