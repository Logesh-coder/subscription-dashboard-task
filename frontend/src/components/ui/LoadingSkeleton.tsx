const LoadingSkeleton = () => {
    return (
        <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="h-24 rounded-3xl bg-slate-200/80 animate-pulse" />
            ))}
        </div>
    );
};

export default LoadingSkeleton;
