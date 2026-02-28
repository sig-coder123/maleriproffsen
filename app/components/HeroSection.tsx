export default function HeroSection() {
    return (
        <div className="@container">
            <div className="@[480px]:p-4">
                <div
                    className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-2xl items-center justify-center p-6 relative overflow-hidden"
                    role="img"
                    aria-label="Modern living room with freshly painted blue walls and white trim"
                    style={{
                        backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB6P_nHM8XqY3nuWGifQ6HQu8-w1dzklkwAOWLPGLwkt7X91IHm47mZkRSqAys7yU2lUUFxNe5OcnRkfCEaRJ_Vy1ruvp9JqU4ct5qLW5CsVGMoJ0x1003lPDZESJi5e01zdTMwhiT2daVJvrr6WRuaZXy45BvjB4b5k8CMHe57egwW-wnvOCyHxXDIujqbJPc7OLIcL5klFX9O-07KbqOY0Os_zzKe-vMNm2fObtPNCDEiMOA9WUwo8VYJjepiJHyuvHU6lLcgfyi_")`,
                    }}
                >
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

                    <div className="flex flex-col gap-4 text-center z-10 max-w-lg">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-semibold tracking-wider uppercase w-fit mx-auto border border-white/30">
                            Certifierade Målare
                        </span>
                        <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl drop-shadow-sm">
                            Proffsiga målare för ditt hem
                        </h1>
                        <h2 className="text-gray-100 text-base font-medium leading-relaxed max-w-md mx-auto drop-shadow-sm">
                            Förvandla ditt hem med experthjälp. Kvalitet, trygghet och nöjda
                            kunder i varje penseldrag.
                        </h2>
                    </div>

                    <div className="flex flex-col w-full gap-3 items-center z-10">
                        <button className="flex w-full max-w-[320px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary hover:bg-primary-dark transition-all text-white text-base font-bold shadow-lg shadow-primary/30">
                            <span className="truncate">Få en gratis offert</span>
                            <span className="material-symbols-outlined ml-2 text-sm">
                                arrow_forward
                            </span>
                        </button>
                        <p className="text-gray-300 text-xs font-medium">
                            Svar inom 24 timmar
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
