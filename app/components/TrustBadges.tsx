const badges = [
    { icon: "verified_user", label: "Auktoriserad" },
    { icon: "shield", label: "Försäkrad" },
    { icon: "star", label: "5-stjärnor" },
];

export default function TrustBadges() {
    return (
        <section className="py-8 px-4 bg-background-light">
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
                {badges.map((badge) => (
                    <div
                        key={badge.label}
                        className="flex flex-col items-center gap-2 text-center"
                    >
                        <div className="size-12 rounded-full bg-blue-100 text-primary flex items-center justify-center mb-1">
                            <span className="material-symbols-outlined">{badge.icon}</span>
                        </div>
                        <span className="text-xs font-bold text-text-main">
                            {badge.label}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}
