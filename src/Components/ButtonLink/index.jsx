const ButtonLink = ({ href, contentText }) => {
  return (
    <a className="button-link" href={href}>
      <span>{contentText}</span>
      {/* <img src="../../../public/svg/arrow.svg" alt="arrow" /> */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_d_21_763)">
          <path d="M4.54501 13.1814L18.9277 13.1814L12.3273 19.7818L13.9995 21.4541L23.4541 11.9995L13.9995 2.54501L12.3273 4.21725L18.9277 10.8177L4.54501 10.8177L4.54501 13.1814Z" />
        </g>
        <defs>
          <filter
            id="filter0_d_21_763"
            x="0.544922"
            y="0.544922"
            width="26.9092"
            height="26.9092"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="2" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.21 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_21_763"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect1_dropShadow_21_763"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
    </a>
  );
};

export default ButtonLink;
