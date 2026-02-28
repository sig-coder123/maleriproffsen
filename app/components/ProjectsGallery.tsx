const projects = [
    {
        title: "Villa Bromma",
        category: "Invändigt",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAO3RXUWuToaKds25N6Dy-JlMYIquQrbDlvPExXQ8FMtM9j_-vzjhItQOnHj7umhIbzohqmQF55d-cYgubXDV292XBdMcPElq5sa2eaqGMZmpUlIRmnvGiD0fbICiPbSgLz0CWzm7seIXtYVxHlxVOVQ8lfzQogtACt_BELQxmPLrSWSFDT-bh6xjQalljpee2T5JcYmkl8B9SRBDD6h22KkR1u9orHblHyarx6RiTSYmH7iieAEHuLOBPDxiG3NKXuebx_gP7f2-xO",
        alt: "Modern kitchen with white cabinets and painted walls",
    },
    {
        title: "Radhus Nacka",
        category: "Fasadmålning",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBPKJ1sqFYnfJu-AZCUXdhN-BWR9hI4y3J_4ETk8N5vofk0Rz-JdS3SaSKtK9oBuS9cyDLNpfnwR1p9nd5x6MYlnsqZIRFBUTLrSwDIB23E5I-XgVb9ZpefiytOOh-kSGFWhntDvUZa64LV6TCdJP85OhUAXzneZfVSY2aYPJlFgKX4GmWONtHooVDv5O3tRr5Kkw_h2__b98IO8Z4TNdB6SlrXBgeLBDLbjEIs8tvw2jPDCOjC-zX9jy0hkI6Z4jAt0A4_00nohMHB",
        alt: "Exterior of a classic Swedish house painted red",
    },
];

export default function ProjectsGallery() {
    return (
        <section id="projekt" className="py-8 px-4 bg-background-light">
            <h2 className="text-text-main text-[22px] font-bold leading-tight tracking-[-0.015em] mb-6">
                Senaste Projekt
            </h2>

            <div className="grid grid-cols-2 gap-3">
                {projects.map((project) => (
                    <div
                        key={project.title}
                        className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                            role="img"
                            aria-label={project.alt}
                            style={{ backgroundImage: `url("${project.image}")` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-3">
                            <p className="text-white font-bold text-sm">{project.title}</p>
                            <p className="text-white/80 text-xs">{project.category}</p>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-4 py-3 border border-gray-300 rounded-xl text-sm font-bold text-text-main hover:bg-gray-50 transition-colors cursor-pointer">
                Visa fler projekt
            </button>
        </section>
    );
}
