import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Why from '@/components/Why';
import Preorder from '@/components/Preorder';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink antialiased">
      <Header />
      <main>
        <Hero />
        <Features />
        <Why />
        <Preorder />
      </main>
      <Footer />
    </div>
  );
}

export default App;
