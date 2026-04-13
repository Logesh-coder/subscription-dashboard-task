interface SectionHeaderProps {
    eyebrow: string;
    title: string;
    description?: string;
    centered?: boolean;
}

export const SectionHeader = ({
    eyebrow,
    title,
    description,
    centered = true,
}: SectionHeaderProps) => {
    return (
        <div className={`mx-auto max-w-2xl ${centered ? 'text-center' : ''}`}>
            <span className="text-sm font-semibold uppercase tracking-widest text-brand">{eyebrow}</span>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900">{title}</h2>
            {description && (
                <p className="mt-4 text-lg text-slate-500">{description}</p>
            )}
        </div>
    );
};
