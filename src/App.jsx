import { useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Aboutus from "./components/Aboutus";
import Services from "./components/services";
import Feedback from "./components/Feedback";
import Casestudies from "./components/CaseStudies";
import Great_software from "./components/Great_software";
import Ourdesign from "./components/Ourdesign";
import Techstack from "./components/Techstack";
import Development from "./components/Development";
import Foot from "./components/Foot";
import Hire from "./components/Hire";
function App(){
  const about=useRef(null);
  const services=useRef(null);
  const studies = useRef(null);
  const ourdesign =useRef(null);
  const hire =useRef(null);

  return(
    <div className="bg-gray-50 min-h-screen">
      <Navbar services={services} about={about} studies={studies} ourdesign={ourdesign} hire={hire}></Navbar>
      <Hero></Hero>
      <div ref={about} className="scroll-mt-20">
        <Aboutus></Aboutus>
      </div>
     <div ref={services} className="scroll-mt-20"> 
      <Services> </Services>
      </div>
      
      <Feedback></Feedback>
     <div ref={studies} className="scroll-mt-20">
       <Casestudies></Casestudies>
     </div>
      <Great_software></Great_software>
      <div ref={ourdesign} className="scroll-mt-20">
        <Ourdesign></Ourdesign>
      </div>
      <Techstack></Techstack>
      <Development></Development>
      <div ref={hire} className="scroll-mt-20">
      <Foot></Foot>
        
      </div>
<Hire></Hire>

    </div>
  )
}
export default App;