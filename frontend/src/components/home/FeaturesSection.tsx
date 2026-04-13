import { FEATURES } from '../../constants/home.constants';
import { SectionHeader } from '../shared/SectionHeader';
import { FeatureCard } from './cards/FeatureCard';

export const FeaturesSection = () => (
    <section id="features" className="bg-white px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
            <SectionHeader
                eyebrow="Why SubsHub"
                title="Everything you need, nothing you don't"
                description="Built for teams that want a clean, reliable subscription management experience without the bloat."
            />
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {FEATURES.map((feature) => (
                    <FeatureCard key={feature.title} feature={feature} />
                ))}
            </div>
        </div>
    </section>
);
