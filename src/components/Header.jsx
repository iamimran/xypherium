export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#8A2BE2]/20 bg-[#1A103C]/80 px-4 py-3 backdrop-blur-sm sm:px-10 md:px-20 lg:px-40">
      <div className="flex items-center gap-4 text-white">
        <div className="size-6 text-[#00BFFF]">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path
              clipRule="evenodd"
              d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z"
              fill="currentColor"
              fillRule="evenodd"
            ></path>
          </svg>
        </div>
        <h2 className="font-display text-xl font-bold leading-tight tracking-[-0.015em] text-white">
          Xypherium
        </h2>
      </div>
      <nav className="hidden items-center gap-9 lg:flex">
        <a className="text-sm font-medium leading-normal text-white hover:text-[#00BFFF]" href="#">
          Services
        </a>
        <a className="text-sm font-medium leading-normal text-white hover:text-[#00BFFF]" href="#">
          Work
        </a>
        <a className="text-sm font-medium leading-normal text-white hover:text-[#00BFFF]" href="#">
          About
        </a>
        <a className="text-sm font-medium leading-normal text-white hover:text-[#00BFFF]" href="#">
          Contact
        </a>
      </nav>
      <div className="flex flex-1 justify-end">
        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#00BFFF] text-[#1A103C] text-sm font-bold leading-normal tracking-[0.015em] transition-all hover:shadow-[0_0_20px_#00BFFF]">
          <span className="truncate">Book a Call</span>
        </button>
      </div>
    </header>
  );
}
