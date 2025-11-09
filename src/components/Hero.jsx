export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-64px)] w-full items-center justify-center py-20 px-4 sm:px-10">
      <div
        className="absolute inset-0 z-0 h-full w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC1CiSNmzoqASBzjGF6wXkgnKpMVG5x2m3F0MrXzigpJNp7M8ol6DhTt9hB_l9RO64LxyGcIJU12yrXA5ToVo7sG1oCSVVyf0_nKnC8UqcqnrEmfxYUBuguXoqFegI20WlZBktB5rVL9pNJT0jvdlKr4KOPFB0dV8nnvoyBx7wahIPKdotWS2I8SrvPuVdmnQTo_8vnCyQXdS9KRfbkBOswAEMxQx69j76pgxkSU4X3m7NcmtFbFTdlGR1lAjHoznV7W05vbwz7tbw')",
        }}
      >
        <div className="absolute inset-0 bg-[#1A103C] opacity-80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A103C] via-transparent to-transparent"></div>
      </div>
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <h1 className="font-display text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Pioneering Cloud, AI, and DevOps solutions for tomorrow's leaders.
        </h1>
        <p className="max-w-2xl text-base font-normal leading-normal text-gray-300 md:text-lg">
          We partner with visionary companies to architect, build, and scale
          transformative technology.
        </p>
        <button className="mt-4 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-[#00BFFF] text-[#1A103C] text-base font-bold leading-normal tracking-[0.015em] transition-all hover:shadow-[0_0_20px_#00BFFF]">
          <span className="truncate">Let’s Build the Future</span>
        </button>
      </div>
    </section>
  );
}
