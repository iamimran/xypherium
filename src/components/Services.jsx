
export default function Services() {
  return (
    <main className="flex flex-col gap-12 mt-10 md:mt-16">
      {/* PageHeading */}
      <div className="flex flex-wrap justify-between gap-3 p-4 text-center">
        <div className="flex w-full flex-col gap-3">
          <h1 className="text-text-primary text-4xl sm:text-5xl md:text-6xl font-bold font-display tracking-tighter">Explore Our Expertise</h1>
          <p className="text-text-secondary text-base md:text-lg font-normal leading-normal max-w-2xl mx-auto">
            We provide cutting-edge solutions in cloud, AI, and full-stack product development to drive your business forward and turn ambitious ideas into reality.
          </p>
        </div>
      </div>
      {/* Core Tech Services Section */}
      <section className="flex flex-col gap-4">
        <h2 className="text-text-primary text-2xl md:text-3xl font-bold font-display tracking-tight px-4 pb-3 pt-5">Core Tech Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-4">
          <div className="flex flex-col flex-1 gap-3 rounded-xl border border-border-dark bg-surface-dark p-6 transition-all hover:border-accent-violet hover:shadow-2xl hover:shadow-accent-violet/10">
            <div className="text-primary"><span className="material-symbols-outlined">cloud</span></div>
            <div className="flex flex-col gap-2 flex-grow">
              <h3 className="text-text-primary text-lg font-bold font-display leading-tight">Cloud Services</h3>
              <p className="text-text-secondary text-sm font-normal leading-normal">Scalable, resilient, and cost-effective cloud infrastructure solutions tailored to your needs.</p>
            </div>
            <a className="inline-flex items-center gap-2 text-sm font-bold text-accent-green mt-4 group" href="#">
              Learn More <span className="material-symbols-outlined !text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
          <div className="flex flex-col flex-1 gap-3 rounded-xl border border-border-dark bg-surface-dark p-6 transition-all hover:border-accent-violet hover:shadow-2xl hover:shadow-accent-violet/10">
            <div className="text-primary"><span className="material-symbols-outlined">security</span></div>
            <div className="flex flex-col gap-2 flex-grow">
              <h3 className="text-text-primary text-lg font-bold font-display leading-tight">Cloud Security</h3>
              <p className="text-text-secondary text-sm font-normal leading-normal">Comprehensive security protocols and managed services to protect your cloud assets.</p>
            </div>
            <a className="inline-flex items-center gap-2 text-sm font-bold text-accent-green mt-4 group" href="#">
              Learn More <span className="material-symbols-outlined !text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
          <div className="flex flex-col flex-1 gap-3 rounded-xl border border-border-dark bg-surface-dark p-6 transition-all hover:border-accent-violet hover:shadow-2xl hover:shadow-accent-violet/10">
            <div className="text-primary"><span className="material-symbols-outlined">deployed_code</span></div>
            <div className="flex flex-col gap-2 flex-grow">
              <h3 className="text-text-primary text-lg font-bold font-display leading-tight">DevOps &amp; Kubernetes</h3>
              <p className="text-text-secondary text-sm font-normal leading-normal">Accelerate your development lifecycle with our CI/CD and container orchestration expertise.</p>
            </div>
            <a className="inline-flex items-center gap-2 text-sm font-bold text-accent-green mt-4 group" href="#">
              Learn More <span className="material-symbols-outlined !text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
          <div className="flex flex-col flex-1 gap-3 rounded-xl border border-border-dark bg-surface-dark p-6 transition-all hover:border-accent-violet hover:shadow-2xl hover:shadow-accent-violet/10">
            <div className="text-primary"><span className="material-symbols-outlined">neurology</span></div>
            <div className="flex flex-col gap-2 flex-grow">
              <h3 className="text-text-primary text-lg font-bold font-display leading-tight">AI &amp; ML Solutions</h3>
              <p className="text-text-secondary text-sm font-normal leading-normal">Leverage artificial intelligence and machine learning to unlock new possibilities.</p>
            </div>
            <a className="inline-flex items-center gap-2 text-sm font-bold text-accent-green mt-4 group" href="#">
              Learn More <span className="material-symbols-outlined !text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>
      {/* Product Development Section */}
      <section className="flex flex-col gap-4">
        <h2 className="text-text-primary text-2xl md:text-3xl font-bold font-display tracking-tight px-4 pb-3 pt-5">Product Development</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
          <div className="flex flex-col flex-1 gap-3 rounded-xl border border-border-dark bg-surface-dark p-6 transition-all hover:border-accent-violet hover:shadow-2xl hover:shadow-accent-violet/10">
            <div className="text-primary"><span className="material-symbols-outlined">code</span></div>
            <div className="flex flex-col gap-2 flex-grow">
              <h3 className="text-text-primary text-lg font-bold font-display leading-tight">Web Development</h3>
              <p className="text-text-secondary text-sm font-normal leading-normal">Building robust, scalable, and intuitive full-stack web applications for modern businesses.</p>
            </div>
            <a className="inline-flex items-center gap-2 text-sm font-bold text-accent-green mt-4 group" href="#">
              Learn More <span className="material-symbols-outlined !text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
          <div className="flex flex-col flex-1 gap-3 rounded-xl border border-border-dark bg-surface-dark p-6 transition-all hover:border-accent-violet hover:shadow-2xl hover:shadow-accent-violet/10">
            <div className="text-primary"><span className="material-symbols-outlined">smartphone</span></div>
            <div className="flex flex-col gap-2 flex-grow">
              <h3 className="text-text-primary text-lg font-bold font-display leading-tight">Mobile App Development</h3>
              <p className="text-text-secondary text-sm font-normal leading-normal">Creating seamless native and hybrid mobile experiences for iOS and Android platforms.</p>
            </div>
            <a className="inline-flex items-center gap-2 text-sm font-bold text-accent-green mt-4 group" href="#">
              Learn More <span className="material-symbols-outlined !text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
          <div className="flex flex-col flex-1 gap-3 rounded-xl border border-border-dark bg-surface-dark p-6 transition-all hover:border-accent-violet hover:shadow-2xl hover:shadow-accent-violet/10">
            <div className="text-primary"><span className="material-symbols-outlined">groups</span></div>
            <div className="flex flex-col gap-2 flex-grow">
              <h3 className="text-text-primary text-lg font-bold font-display leading-tight">Tech Resource Augmentation</h3>
              <p className="text-text-secondary text-sm font-normal leading-normal">Providing skilled tech talent to seamlessly integrate with and augment your existing teams.</p>
            </div>
            <a className="inline-flex items-center gap-2 text-sm font-bold text-accent-green mt-4 group" href="#">
              Learn More <span className="material-symbols-outlined !text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
