import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Teaching from './components/Teaching';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InfiniteHorizontalScroll from './components/InfiniteHorizontalScroll'; // fixed
import WhatsappButton from './components/whatsapp';
import Community from './components/Community';
import Resources from './components/Resources';
import Classessec from './components/Classessec';

function App() {
  return (
    <div className="font-sans text-gray-800">
      <Navbar />
      <WhatsappButton />
      <Hero />
      <InfiniteHorizontalScroll /> {/* fixed */}
      <About />
      <Teaching />
      <Classessec />
      <Resources />
      <Community />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
