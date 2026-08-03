import { Route, Switch, Router as WouterRouter } from 'wouter';
import Header from './components/sections/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Work from './components/sections/Work';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Achievements from './components/sections/Achievements';
import Hackathons from './components/sections/Hackathons';
import Footer from './components/sections/Footer';

function Portfolio() {
  return (
    <div className="bg-background text-foreground min-h-[100dvh] selection:bg-muted selection:text-foreground">
      <Header />
      <main className="max-w-3xl mx-auto px-6 py-12 md:py-24 space-y-24 md:space-y-32">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Hackathons />
        <Experience />
        <Achievements />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Switch>
        <Route path="/" component={Portfolio} />
        <Route>
          <div className="min-h-[100dvh] flex items-center justify-center font-sans text-muted-foreground">
            <p>404 | NOT FOUND</p>
          </div>
        </Route>
      </Switch>
    </WouterRouter>
  );
}

export default App;
