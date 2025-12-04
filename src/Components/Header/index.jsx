import Container from "../Container";
import Logo from "../Logo";
import Nav from "../Nav";
import LanguageSwitcher from "../LanguageSwitcher";
import RequestCall from "../RequestCall";

const Header = ({ children }) => {
  return (
    <header>
      <Container>
        <div className="header-inner">
          <Logo />
          <Nav />
          <LanguageSwitcher />
          <RequestCall />
        </div>
      </Container>
    </header>
  );
};

export default Header;
