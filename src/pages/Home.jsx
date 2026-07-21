import BlogSection from '../components/BlogSection';
import CodeEditorSection from '../components/CodeEditor/CodeEditorSection';
import Header from '../components/Header/Header';
import ProgrammingSlider from '../components/programming/ProgrammingSlider';
import ProjectsSection from '../components/projects/ProjectsSection';
import QuizSection from '../components/quiz/QuizSection';
import Resources from '../components/Resources';

const Home = () => {
  return (
    <div>
      <Header/>
      <Resources/>
      <BlogSection/>
      <CodeEditorSection/>
      <ProjectsSection />
      <QuizSection/>
      <ProgrammingSlider />
    </div>
  );
};

export default Home;