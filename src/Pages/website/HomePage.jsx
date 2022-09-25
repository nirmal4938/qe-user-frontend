import Hero from "../../components/website/Home/Hero"
import About from "../../components/website/Home/About"
import Services from "../../components/website/Home/Services"
import Pricing from "../../components/website/Home/Pricing"
import Features from "../../components/website/Home/Features"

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