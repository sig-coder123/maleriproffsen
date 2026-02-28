"use client";

import { usePathname } from "next/navigation";

const navItems = [
    { label: "Hem", icon: "home", href: "/", iconFilled: true },
    { label: "Tjänster", icon: "brush", href: "#tjanster", iconFilled: false },
    {
        label: "Projekt",
        icon: "photo_library",
        href: "#projekt",
        iconFilled: false,
    },
    { label: "Kontakt", icon: "call", href: "#kontakt", iconFilled: false },
];

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <>
            {/* Spacer so content doesn't get hidden behind fixed nav */}
            <div className="h-20" />

            <nav className="fixed bottom-0 left-0 right-0 border-t border-[#f0f2f4] bg-white px-4 pb-6 pt-2 z-50 shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
                <div className="flex gap-2 max-w-lg mx-auto">
                    {navItems.map((item) => {
                        const isActive = item.href === "/" && pathname === "/";
                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                className={`flex flex-1 flex-col items-center justify-end gap-1 rounded-full transition-colors ${isActive
                                        ? "text-primary"
                                        : "text-text-muted hover:text-primary"
                                    }`}
                            >
                                <div className="flex h-8 items-center justify-center">
                                    <span
                                        className="material-symbols-outlined text-[24px]"
                                        style={
                                            isActive
                                                ? ({
                                                    fontVariationSettings: "'FILL' 1",
                                                } as React.CSSProperties)
                                                : undefined
                                        }
                                    >
                                        {item.icon}
                                    </span>
                                </div>
                                <p className="text-xs font-medium leading-normal tracking-[0.015em]">
                                    {item.label}
                                </p>
                            </a>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
