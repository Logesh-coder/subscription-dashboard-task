import { PublicNavbar } from '../components/common/PublicNavbar';
import { CtaBanner } from '../components/home/CtaBanner';
import { FeaturesSection } from '../components/home/FeaturesSection';
import { Footer } from '../components/home/Footer';
import { HeroSection } from '../components/home/HeroSection';
import { PricingSection } from '../components/home/PricingSection';
import { WorkflowSection } from '../components/home/WorkflowSection';
import { usePlans } from '../hooks/usePlans';

const HomePage = () => {
    const { plans, loading } = usePlans();

    return (
        <div className="min-h-screen bg-white">
            <PublicNavbar />
            <HeroSection />
            <FeaturesSection />
            <WorkflowSection />
            <PricingSection plans={plans} loading={loading} />
            <CtaBanner />
            <Footer />
        </div>
    );
};

export default HomePage;
