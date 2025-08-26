

import Hero from "./components/Hero";
import Movablebridge from "./components/Movablebridge";
import BridgePictures from "./components/BridgePictures";
import YourShortcut from "./components/YourShortcut";
import SocialMedia from "./components/SocialMedia";
import Experience from "./components/Experience";
import Serviceprice from "./components/Serviceprice";
import Asked from "./components/Asked";
import Footer from "./components/Footer";
import Navbarr from "./components/Navbarr";


export default function Home() {
  return (
    <div>
      <Navbarr/>
      <Hero/>
      <Movablebridge/>
      <BridgePictures/>
      <YourShortcut/>
      <SocialMedia/>
      <Experience/>
      <Serviceprice/>
      <Asked/>
      <Footer/>
    </div>
  );
}
