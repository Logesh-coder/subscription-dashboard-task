import { FeatureItem } from '../../../constants/home.constants';

interface FeatureCardProps {
    feature: FeatureItem;
}

export const FeatureCard = ({ feature }: FeatureCardProps) => (
    <div className="group rounded-3xl border border-slate-100 bg-slate-50 p-7 transition duration-300 hover:border-brand/20 hover:bg-white hover:shadow-lg hover:shadow-brand/5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
            {feature.icon}
        </div>
        <h3 className="mt-5 text-base font-bold text-slate-900">{feature.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">{feature.description}</p>
    </div>
);
