export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-10 md:px-20 lg:px-40">
      <div className="mx-auto max-w-[960px]">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="flex flex-col rounded-xl border border-[#8A2BE2]/30 bg-[#1A103C]/50 p-8 backdrop-blur-sm">
            <span className="material-symbols-outlined text-4xl text-[#39FF14]">
              format_quote
            </span>
            <blockquote className="mt-4 text-lg italic leading-relaxed text-white">
              "Working with Xypherium was a game-changer. Their expertise in
              cloud architecture and AI accelerated our roadmap by months and
              delivered results beyond our expectations."
            </blockquote>
            <footer className="mt-6">
              <p className="font-bold text-white">Jane Doe</p>
              <p className="text-sm text-gray-400">CEO, Innovatech</p>
            </footer>
          </div>
          <div className="hidden flex-col rounded-xl border border-[#8A2BE2]/30 bg-[#1A103C]/50 p-8 opacity-60 backdrop-blur-sm md:flex">
            <span className="material-symbols-outlined text-4xl text-[#39FF14]">
              format_quote
            </span>
            <blockquote className="mt-4 text-lg italic leading-relaxed text-white">
              "The DevOps transformation they implemented streamlined our
              entire development process. We're deploying faster and more
              reliably than ever before."
            </blockquote>
            <footer className="mt-6">
              <p className="font-bold text-white">John Smith</p>
              <p className="text-sm text-gray-400">
                CTO, Enterprise Solutions
              </p>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}
