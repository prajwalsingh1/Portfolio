import About from './component/About'
import Contact from './component/Contact'
import Footer from './component/Footer'
import Hero from './component/Hero'
import Navbar from './component/Navbar'
import Projects from './component/Projects'

import Skills from './component/Skills'


const App = () => {
  return (
    <div className="min-h-screen pb-16">
      <div className="relative px-4 pt-16">
        <div className="relative w-full max-w-5xl mx-auto">

          <div className="absolute inset-0 bg-black/30 blur-2xl
          translate-y-4 rounded-lg"/>

          <div className="relative mt-6 min-h-[70vh] bg-[#fefce8] rounded-lg shadow-2xl
          overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-16
            bg-red-100/50 border-red-400/60 z-0">
              <div className="absolute left-4 top-0 bottom-0 flex flex-col
              justify-around py-8 z-20">

                {[...Array(45)].map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-[#8b6f47] shadow-inner
                  border-2 border-amber-900/40">
                  </div>
                ))}
                
              </div>
              <div className="absolute inset-0 bg-notebook-lines
              opacity-60" style={{ backgroundSize: '100% 32%'}}></div>
            </div>
            <div className="relative z-10">
              <Navbar />
              <Hero />
              <About />
              <Projects/>
             <Contact/>
              <Skills/>
             <Footer/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
