import "./App.css";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import SectionCourseFields from "./Components/SectionCourseFields";
import SectionCourses from "./Components/SectionCourses";
import SectionAcademyAdvantages from "./Components/SectionAcademyAdvantages";

const App = () => {
  return (
    <>
      <Header></Header>
      <Hero></Hero>
      <SectionCourseFields></SectionCourseFields>
      <SectionCourses></SectionCourses>
      <SectionAcademyAdvantages></SectionAcademyAdvantages>
    </>
  );
};

export default App;
