 
import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";


const MainLayout = ({ children }) => {

  
  const [visible, setVisible] = useState(false)
  const toggleVisible = () => {
    const scrolled = document.documentElement.scrollTop;
    if (scrolled > 300) {
      setVisible(true)
    }
    else if (scrolled <= 300) {
      setVisible(false)
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
     
    });
  };

  window.addEventListener('scroll', toggleVisible);
  return (
        <>
          <Header />
        <div className='children-content'>
           
                {children}
        </div>
        <Footer />
        
      <a href="#/" onClick={scrollToTop}  className={"back-to-top d-flex align-items-center justify-content-center " + (visible ? 'active' : '')}><i className="bi bi-arrow-up-short"></i></a>
        </>
  );
};

export default MainLayout;
