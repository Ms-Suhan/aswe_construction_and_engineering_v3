

import CompanyFacts from './components/CompanyFacts'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Services from './components/Services'
import CompanyHistory from './components/History'
import TechnicalPractice from './components/TechnicalPractice'
import Leadership from './components/Leadership'
import ContactCTA from './components/ContactCTA'
import Footer from './components/Footer'
import GlobeSection from './components/globe/GlobeSection'
import Clients from './components/Clients'


function App() {
  
  return (
   <>
   
   <Hero/>
   <CompanyFacts/>
   <Services/>
    <GlobeSection/>
   <Projects/>
   <CompanyHistory/>
   <Leadership/>

      <Clients/>
   <ContactCTA/>
   <Footer/>
   </>
    
  ) 
}
   
export default App
