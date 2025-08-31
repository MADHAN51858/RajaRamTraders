import { useEffect } from 'react'
import {  useLocation} from 'react-router-dom';
import DiscountFormModal from './popup';
import HeroCarousel from '../Carsoul/slider';
import OurProducts from '../OurProducts';
import WhyChooseUs from '../WhyUs';
import HeroSection from '../section';
import SnackSackLoader from '../PreLoader';
import CertificationSection from '../Trust';
import FAQSection from '../FAQ';
import HeroSection2 from '../section2';

export default function Home() {
    const location = useLocation();
    
      useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, [location.state]);
    return (
        <div className="mx-auto w-full max-w-10xl">
            <DiscountFormModal />
            <SnackSackLoader/>
            <HeroCarousel />
            <OurProducts />
            <WhyChooseUs />
            <HeroSection />
            <CertificationSection />
            <FAQSection />
            <HeroSection2 />
        </div>
    );
}




