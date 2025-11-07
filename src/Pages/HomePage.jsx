import HeroSection from './../components/HeroSection/Herosection';
import ProductsSection from './../components/Products/ProductsSection';
import Services from './../components/services/Services';
import TrustSection from './../components/Trust & Credentials/TrustSection';

export default function HomePage() {
    return (
        <div>
            <HeroSection />
            <ProductsSection />
            <Services />
            <TrustSection />
        </div>
    )
}
