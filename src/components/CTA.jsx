export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-10">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-xl border border-[#8A2BE2]/20 bg-gradient-to-br from-gradient-from to-gradient-to p-12 text-center">
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          Ready to transform your vision into reality?
        </h2>
        <p className="text-base font-normal leading-normal text-gray-300">
          Let's discuss how our expertise can fuel your next big innovation.
        </p>
        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-[#00BFFF] text-[#1A103C] text-base font-bold leading-normal tracking-[0.015em] transition-all hover:shadow-[0_0_20px_#00BFFF]">
            <span className="truncate">Book a Discovery Call</span>
          </button>
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-transparent text-white ring-1 ring-[#00BFFF] text-base font-bold leading-normal tracking-[0.015em] transition-all hover:bg-[#00BFFF]/20">
            <span className="truncate">Explore Our Work</span>
          </button>
        </div>
      </div>
    </section>
  );
}
