import { useEffect, useState } from "react";

const heroImage = "/lovable-uploads/a4872442-0060-438a-a35e-092a4efc7db6.png";

export const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`,
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-awfis-dark/40 via-black/30 to-awfis-red/20" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-awfis-red rounded-full animate-pulse opacity-60" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-primary rounded-full animate-pulse opacity-40" />
        <div className="absolute bottom-32 left-20 w-1.5 h-1.5 bg-awfis-red rounded-full animate-pulse opacity-50" />
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6 mx-4">
        {/* Logo with hover effect */}
        <div className="flex items-center justify-center mb-8 animate-fade-in">
          <img
            src="/lovable-uploads/e8ebe798-4c49-4c69-8318-03f64ffc5335.png"
            alt="Awfis Logo"
            className="h-16 w-auto object-contain transition-transform duration-300 hover:scale-110 hover:brightness-110"
          />
        </div>

        {/* Main heading with contrasting colors */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight animate-fade-in [animation-delay:0.2s]">
          <span className="text-white drop-shadow-2xl">Premium Workspace</span>
          <br />
          <span className="text-orange-400 drop-shadow-2xl">Solutions</span>
        </h1>

        {/* Subtitle with glow effect */}
        <h2 className="text-2xl md:text-3xl mb-8 font-semibold animate-fade-in [animation-delay:0.4s]">
          <span
            className="text-white/95 drop-shadow-lg"
            style={{
              textShadow:
                "0 0 20px hsl(var(--awfis-red) / 0.5), 0 0 40px hsl(var(--awfis-red) / 0.3)",
            }}
          >
            Exclusively for ISB Alumni
          </span>
        </h2>

        {/* Decorative border */}
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-awfis-red to-transparent mx-auto animate-fade-in [animation-delay:0.6s]" />
      </div>
    </section>
  );
};
