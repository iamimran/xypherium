export default function Header() {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-border-dark px-4 sm:px-10 py-3">
      <div className="flex items-center gap-4">
        <div className="size-6 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path
              clipRule="evenodd"
              d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z"
              fill="currentColor"
              fillRule="evenodd"
            ></path>
          </svg>
        </div>
        <h2 className="text-text-primary text-xl font-bold font-display tracking-[-0.015em]">Xypherium</h2>
      </div>
      <div className="hidden md:flex flex-1 justify-end gap-8">
        <div className="flex items-center gap-9">
          <a className="text-text-primary text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Services</a>
          <a className="text-text-primary text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Case Studies</a>
          <a className="text-text-primary text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">About Us</a>
          <a className="text-text-primary text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Contact</a>
        </div>
        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold font-display leading-normal tracking-[0.015em] hover:bg-opacity-80 transition-colors">
          <span className="truncate">Get a Quote</span>
        </button>
      </div>
      <button className="md:hidden p-2 rounded-md text-text-primary hover:bg-surface-dark transition-colors">
        <span className="material-symbols-outlined !text-2xl">menu</span>
      </button>
    </header>
  );
}
