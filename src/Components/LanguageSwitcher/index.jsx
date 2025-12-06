import { useState } from "react";

const LanguageSwitcher = () => {

  const [languagesStatus, setLanguagesStatus] = useState("languages-inactive");

  const btnLanguageSwitcherOnClick = () => {
    languagesStatus === "languages-inactive"
    ? setLanguagesStatus("")
    : setLanguagesStatus("languages-inactive");
  }

  return (
    <div className="btn-language-switcher-wrap">
      <button onClick={btnLanguageSwitcherOnClick} className="btn-language-switcher">
        <img src="../../public/images/uk.webp" alt="English Language" />
        <span>EN</span>
        <img src="../../public/icons/arrow.png" alt="arrow" />
      </button>

      <div className={"languages" + " " + languagesStatus}>
        <button>
          <img src="../../public/images/az.webp" alt="Azerbaijan Language" />
          <span>AZ</span>
        </button>
        <button>
          <img src="../../public/images/uk.webp" alt="English Language" />
          <span>EN</span>
        </button>
      </div>
    </div>
    
  );
};

export default LanguageSwitcher;
