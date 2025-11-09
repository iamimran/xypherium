import Header from './components/Header';
import Services from './components/Services';

function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-body text-text-primary">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              <Header />
              <Services />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
