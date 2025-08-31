import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HeroSection from '../Infrastructure/Section1'
import InfrastructurePage from '../Infrastructure/HowWe'
import ProcessTimeline from '../Infrastructure/Stepper'

function Infrastructure() {
  const location = useLocation();
      
        useEffect(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, [location.state]);

  return (
     <div className="mx-auto w-full max-w-10xl">
      <HeroSection />
      <InfrastructurePage/>
      <ProcessTimeline />
    </div>
  )
}

export default Infrastructure
