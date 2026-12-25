import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  return (
    <div data-clearance="guest">
      <Header />
      <main>
        <section id="about">
          <h2>Про мене</h2>
          <p>
            Студентка 2-го курсу спеціальності «Кібербезпека» у НУ «Львівська політехніка».
            Поєдную практичний досвід у тестуванні ПЗ, моніторингу хмарної інфраструктури та
            дослідженні безпеки вебзастосунків із любов&apos;ю до чистої документації й автоматизації.
          </p>
        </section>
        <Experience />
        <Education />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}

export default App;
