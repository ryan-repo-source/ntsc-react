import { Route, Routes, BrowserRouter as Router, useLocation } from 'react-router-dom';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Partners from './pages/Partners';
import Commercial_Vehicle from './pages/Commercial_Vehicle';
import Vehicle_Detail from './pages/Vehicle_Detail';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Darb from './pages/Darb';
import ScrollToTop from './components/ScrollTop';
import WOW from 'wowjs';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { useEffect } from 'react';
import Privacy from './pages/Privacy';
import { Context } from './context/context';

function App() {

  useEffect(() => {
    const wow = new WOW.WOW({
      live: false,
    });
    wow.init();
  }, []);


  const location = useLocation();

  useEffect(() => {
    NProgress.start();
    const timer = setTimeout(() => {
      NProgress.done();
    }, 700);

    return () => clearTimeout(timer);
  }, [location]);

  const { cmsContact, getcontactData } = Context();

  useEffect(() => {
    getcontactData();
  }, []);

  useEffect(() => {
    const linkElement = document.querySelector('link[rel="icon"]');
    if (linkElement) {
      linkElement.href = `${cmsContact?.contact_info.favicon}`;
    }
  }, [cmsContact])

  return (
    <>
      <Header />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/commercial-vehicle" element={<Commercial_Vehicle />} />
        <Route path="/vehicle-detail/:c_id/:v_id" element={<Vehicle_Detail />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/darb" element={<Darb />} />
        <Route path="/privacy-policy" element={<Privacy />} />
      </Routes>
      <Footer />
    </>
  );
}

const WrappedApp = () => (
  <Router>
    <App />
  </Router>
);

export default WrappedApp;
