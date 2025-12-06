import "./App.css";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import SectionCourseFields from "./Components/SectionCourseFields";
import SectionCourses from "./Components/SectionCourses";
import SectionAcademyAdvantages from "./Components/SectionAcademyAdvantages";
import SectionTeam from "./Components/SectionTeam";

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <SectionCourseFields />
      <SectionCourses />
      <SectionAcademyAdvantages />
      <SectionTeam />
    </>
  );
};

export default App;
