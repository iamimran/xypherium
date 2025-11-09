import Header from './components/Header';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import TrustedBy from './components/TrustedBy';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';

function App() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col dark group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Expertise />
          <TrustedBy />
          <Testimonials />
          <CTA />
        </main>
      </div>
    </div>
  )
}

export default App
