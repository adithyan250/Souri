import Hero from '../components/Hero';
import AboutPreview from '../components/About'; // Renaming the old About component to Preview locally
import Services from '../components/Services';
import Products from '../components/Products';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="pt-0">
            <Hero />
            <div id="about-preview">
                <AboutPreview />
            </div>
            <div id="services">
                <Services />
            </div>
            <div id="products">
                <Products />
            </div>
            <div id="contact">
                <Footer />
            </div>
        </div>
    );
};

export default Home;
