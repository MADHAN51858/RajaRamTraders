import {  useEffect} from 'react'
import { useLocation } from 'react-router-dom'
import AboutSec1 from '../AboutSec1'
import AboutSec2 from '../AboutSec2'
import AboutSection from '../WhoWeAre'
import MissionVision from '../About/OurMission'
import WhyChoose from '../About/WhyChooseUs'


export default function About() {
  const location = useLocation();
      
        useEffect(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, [location.state]);
  return (
     <>
     <AboutSec1 />
     <AboutSection />
     <MissionVision />
     <WhyChoose />
     <AboutSec2 />
     </>
  );
}