export default function Expertise() {
  return (
    <section className="py-20 px-4 sm:px-10 md:px-20 lg:px-40">
      <div className="mx-auto max-w-[960px]">
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          Our Expertise
        </h2>
        <p className="mt-4 max-w-[720px] text-base font-normal leading-normal text-gray-300">
          From cloud infrastructure to intelligent applications, we provide the
          end-to-end expertise to bring your ideas to life.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-1 flex-col gap-3 rounded-xl border border-[#8A2BE2]/30 bg-[#1A103C]/50 p-6 backdrop-blur-sm transition-all hover:border-[#00BFFF]/50 hover:bg-[#8A2BE2]/10">
            <span className="material-symbols-outlined text-3xl text-[#39FF14]">
              cloud
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-lg font-bold leading-tight text-white">
                Cloud Solutions
              </h3>
              <p className="text-sm font-normal leading-normal text-gray-400">
                Scalable, secure, and resilient cloud architecture.
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-3 rounded-xl border border-[#8A2BE2]/30 bg-[#1A103C]/50 p-6 backdrop-blur-sm transition-all hover:border-[#00BFFF]/50 hover:bg-[#8A2BE2]/10">
            <span className="material-symbols-outlined text-3xl text-[#39FF14]">
              hub
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-lg font-bold leading-tight text-white">
                DevOps &amp; Automation
              </h3>
              <p className="text-sm font-normal leading-normal text-gray-400">
                Streamlining development cycles and accelerating delivery.
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-3 rounded-xl border border-[#8A2BE2]/30 bg-[#1A103C]/50 p-6 backdrop-blur-sm transition-all hover:border-[#00BFFF]/50 hover:bg-[#8A2BE2]/10">
            <span className="material-symbols-outlined text-3xl text-[#39FF14]">
              psychology
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-lg font-bold leading-tight text-white">
                AI &amp; Machine Learning
              </h3>
              <p className="text-sm font-normal leading-normal text-gray-400">
                Leveraging data to build intelligent, predictive systems.
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-3 rounded-xl border border-[#8A2BE2]/30 bg-[#1A103C]/50 p-6 backdrop-blur-sm transition-all hover:border-[#00BFFF]/50 hover:bg-[#8A2BE2]/10">
            <span className="material-symbols-outlined text-3xl text-[#39FF14]">
              devices
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-lg font-bold leading-tight text-white">
                Full-Stack Development
              </h3>
              <p className="text-sm font-normal leading-normal text-gray-400">
                Crafting seamless web and mobile user experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
