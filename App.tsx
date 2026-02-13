import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { School } from './components/School';
import { Specialists } from './components/Specialists';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-primary-200 selection:text-primary-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <School />
        <Specialists />
      </main>
      <Footer />
    </div>
  );
}

export default App;
