import About from "../../components/website/Home/About"
import Features from "../../components/website/Home/Features"
import Hero from "../../components/website/Home/Hero"
import Pricing from "../../components/website/Home/Pricing"
import Services from "../../components/website/Home/Services"

const HomePage = () => {
  return (
   <>
      <Hero />  
      <main id="main">
        <About />
        <Services />
        <Pricing/>
        <Features />
      </main>
   </>
  )
}

export default HomePage