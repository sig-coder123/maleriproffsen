"use client";

import { useState } from "react";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <header className="flex items-center bg-white p-4 sticky top-0 z-50 border-b border-gray-100 shadow-sm">
                <button
                    onClick={() => setMenuOpen(true)}
                    className="text-text-main flex size-12 shrink-0 items-center justify-center cursor-pointer rounded-full hover:bg-gray-50 transition-colors"
                    aria-label="Öppna meny"
                >
                    <span className="material-symbols-outlined text-2xl">menu</span>
                </button>
                <h2 className="text-text-main text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
                    Maleriproffsen
                </h2>
                <div className="flex w-12 items-center justify-center">
                    <a
                        className="bg-primary/10 p-2 rounded-full text-primary hover:bg-primary/20 transition-colors"
                        href="tel:+46701234567"
                        aria-label="Ring oss"
                    >
                        <span className="material-symbols-outlined text-xl">call</span>
                    </a>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {menuOpen && (
                <div className="fixed inset-0 z-[100] flex">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setMenuOpen(false)}
                    />
                    {/* Slide-in Panel */}
                    <nav className="relative z-10 w-72 max-w-[80vw] bg-white h-full shadow-2xl flex flex-col animate-slide-in">
                        <div className="flex items-center justify-between p-4 border-b border-gray-100">
                            <span className="text-lg font-bold text-text-main">
                                Maleriproffsen
                            </span>
                            <button
                                onClick={() => setMenuOpen(false)}
                                className="size-10 flex items-center justify-center rounded-full hover:bg-gray-50 transition-colors"
                                aria-label="Stäng meny"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <ul className="flex flex-col p-4 gap-1">
                            {[
                                { label: "Hem", icon: "home", href: "#" },
                                { label: "Tjänster", icon: "brush", href: "#tjanster" },
                                { label: "Projekt", icon: "photo_library", href: "#projekt" },
                                { label: "Kontakt", icon: "call", href: "#kontakt" },
                            ].map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center gap-3 px-3 py-3 rounded-xl text-text-main hover:bg-primary/5 hover:text-primary transition-colors font-medium"
                                    >
                                        <span className="material-symbols-outlined text-xl">
                                            {item.icon}
                                        </span>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto p-4 border-t border-gray-100">
                            <a
                                href="tel:+46701234567"
                                className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors"
                            >
                                <span className="material-symbols-outlined text-xl">call</span>
                                Ring oss
                            </a>
                        </div>
                    </nav>
                </div>
            )}

            <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.25s ease-out;
        }
      `}</style>
        </>
    );
}
