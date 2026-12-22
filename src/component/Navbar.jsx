
import { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#about' },
    { name: 'Skills', link: '#skills' },
    { name: 'Projects', link: '#projects' },
    { name: 'Contact', link: '#contact' },
  ]

  return (
    <nav className="relative w-full">

      <div className="h-2 w-full bg-linear-to-r from-amber-300 via-yellow-200 to-amber-300 shadow-sm"></div>

      <div className="bg-[#fefce8] border-b border-dashed border-blue-300/60 shadow-sm">

        <div className="max-w-5xl mx-auto pl-24 pr-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            className="font-handwritten text-3xl font-bold text-blue-900 relative"
          >
            My<span className="text-amber-400">.</span>Notebook

            <span className="absolute -bottom-1 left-0 w-full h-1 bg-red-400/60 rounded-full -rotate-1"></span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.link}
                  className="relative font-sketch text-lg text-gray-700 hover:text-blue-900 transition-colors"
                >
                  {link.name}
                  <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-red-900
                  group-hover:w-full transition-all duration-300'></span>
                </a>

              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span className={`w-7 h-0.5 bg-blue-800 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />

            <span className={`w-7 h-0.5 bg-blue-900 transition-all ${isOpen ? 'opacity-0' : ''}`} />

            <span className={`w-7 h-0.5 bg-blue-900 transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>

        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-96' : 'max-h-0'
          }`}
        >
          <ul className="pl-24 pr-6 py-4 space-y-3 bg-[#fefce8] border-t border-dashed border-blue-300">

            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.link}
                  onClick={() => setIsOpen(false)}
                  className="block font-sketch text-lg text-gray-700 hover:text-red-500 transition-colors"
                >
                  ✏️{link.name}
                </a>
              </li>
            ))}

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
