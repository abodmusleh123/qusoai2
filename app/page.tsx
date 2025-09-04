import CreatingClips from "./components/CreatingClips";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Readytotry from "./components/Readytotry";
import VideoCart from "./components/VideoCart";





export default function Home() {
  return (
    <div>
     <Navbar />
     <Hero />
     <VideoCart />
     <CreatingClips />
     <Features />
     <Readytotry />
     <Footer/>
    </div>
  );
}
