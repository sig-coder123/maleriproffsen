const services = [
    {
        icon: "format_paint",
        title: "Invändigt Måleri",
        description: "Professionell målning av väggar, tak och snickerier.",
    },
    {
        icon: "house",
        title: "Utvändigt Måleri",
        description: "Fasadmålning som skyddar och förskönar ditt hus.",
    },
    {
        icon: "imagesmode",
        title: "Tapetsering",
        description: "Noggrann tapetsering med perfekt mönsterpassning.",
    },
];

export default function ServicesSection() {
    return (
        <section
            id="tjanster"
            className="flex flex-col gap-6 px-4 py-8 bg-white rounded-t-3xl -mt-4 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] border-t border-gray-100"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-text-main text-[22px] font-bold leading-tight tracking-[-0.015em]">
                    Våra Tjänster
                </h2>
                <a
                    className="text-primary text-sm font-semibold hover:underline"
                    href="#"
                >
                    Se alla
                </a>
            </div>

            <div className="grid gap-4">
                {services.map((service) => (
                    <div
                        key={service.title}
                        className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                    >
                        <div className="size-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-2xl">
                                {service.icon}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1 flex-1">
                            <h3 className="text-text-main text-base font-bold leading-tight flex items-center justify-between">
                                {service.title}
                                <span className="material-symbols-outlined text-gray-300 text-sm group-hover:text-primary transition-colors">
                                    arrow_forward_ios
                                </span>
                            </h3>
                            <p className="text-text-muted text-sm font-normal leading-normal">
                                {service.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
