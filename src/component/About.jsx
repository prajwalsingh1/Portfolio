import about from '../assets/about.png'
const About = () => {
    return (
        <section id='about' className='relative pl-24 pr-8 md:pr-16 py-12 md:py-16'>
            <div className='absolute top-6 right-8 font-handwriting text-red-500 text-xl'>
                About Me 🧑‍💻
            </div>
            <div className='mb-10'>
                <h2 className='font-handwriting text-5xl md:text-6xl font-bold text-blue-900 relative inline-block'>
                    About Me
                    <svg
                        className="absolute -bottom-1 left-0 w-full"
                        height='12' viewBox="0 0 200 12"
                        preserveAspectRatio="none">
                        <path
                            d="M2 8 Q 50 2, 100 6 T 198 5"
                            stroke="#ef4444"
                            strokeWidth={2.5}
                            fill="none"
                            strokeLinecap="round"
                        />
                    </svg>
                </h2>
            </div>
            <div className="grid md:grid-cols-5 gap-10">
                <div className="md:col-span-3 space-y-6">
                    <div className="font-sketch text-lg md:text-xl text-gray-700 leading-relaxed space-y-5 ">
                        <p className="flex items-start gap-3">
                            <span className="text-red-500 text-2xl mt-0.5">✏️</span>
                            <span>
                                Hello! I'm<strong className="text-blue-900"> Prajwal Singh </strong>
                               <br/>Aspiring <strong> Software Developer and Cyber Security </strong> Enthusiast passionate about building innovative applications, exploring ethical hacking, and creating secure digital solutions.
                            </span>
                        </p>

                        <p className="flex items-start gap-3">
                            <span className="text-red-500 text-2xl mt-0.5">✏️</span>
                            <span>
                                I specialize <strong className="text-purple-900"> Front-End Developer </strong>
                               <br/> with skills in <strong> HTML, CSS, JavaScript, React.js, and Tailwind CSS </strong> Experienced in building responsive layouts, interactive UI components, and user-friendly web interfaces.
                            </span>
                        </p>

                        <p className="flex items-start gap-3">
                            <span className="text-red-500 text-2xl mt-0.5">✏️</span>
                            <span>
                                I specialize <strong className="text-yellow-500"> Cyber Security </strong>
                               <br/> currently exploring <strong> ethical hacking, network security, and web application security. </strong> Exploring secure coding practices to create safer digital solutions.
                            </span>
                        </p>
                    </div>
                    <div className="relative mt-8 bg-yellow-100/70
                border-l-4 border-amber-400 p-5 rounded-md
                shadow-sm transform -rotate-1">
                    <div className="absolute -top-2 left-8 w-16 h-4
                    bg-yellow-300/70 rotate-2 shadow-sm"></div>
                    <p className="font-handwriting text-2xl text-gray-800 leading-snug">
                        "Code is like humor. When you have to explain it, it's bad"
                    </p>
                    <p className="font-sketch text-sm text-gray-600 mt-2 text-right">
                        - Otaku
                    </p>
                </div>
                {/* experience */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-6">
                    <div className="min-w-0 text-center p-2 sm:p-4 bg-white/60
                    rounded-md border-dashed border-blue-300
                    shadow-sm hover:shadow-md transition-shadow">
                        <p className="font-handwriting text-2xl sm:text-4xl
                         text-blue-900">Fresher</p>
                        <p className="font-sketch text-xs sm:text-sm
                        text-gray-600 mt-1">Years Experience</p>
                    </div>
                    <div className="min-w-0 text-center p-2 sm:p-4 bg-white/60
                    rounded-md border-dashed border-blue-300
                    shadow-sm hover:shadow-md transition-shadow">
                        <p className="font-handwriting text-2xl sm:text-4xl
                         text-yellow-600">5</p>
                        <p className="font-sketch text-xs sm:text-sm
                        text-gray-600 mt-1">Projects Done</p>
                    </div>
                    <div className="min-w-0 text-center p-2 sm:p-4 bg-white/60
                    rounded-md border-dashed border-blue-300
                    shadow-sm hover:shadow-md transition-shadow">
                        <p className="font-handwriting text-2xl sm:text-4xl
                         text-green-500">3</p>
                        <p className="font-sketch text-xs sm:text-sm
                        text-gray-600 mt-1">Certificates Done</p>
                    </div>
                </div>
                </div>
                <div className="md:col-span-2 flex flex-col gap-4">
                    <div className="bg-white p-5 sm:p-6 rounded-lg shadow
                    border border-blue-200/60 relative">

                        <div className="absolute -top-3 left-6 w-20 h-6
                        bg-blue-200/70 rotate-2 shadow-sm"></div>
                        <h3 className="font-handwriting text-xl md:text-3xl font-bold
                        text-blue-600 mb-4 flex items-center gap-2">
                            <span>🎓</span>Education
                        </h3>
                        <div className="space-y-4 font-sketch text-gray-700">
                           
                            <div>
                                <p className="font-bold text-gray-800">
                                    Bachelor of Computer Applications
                                </p>
                                <p className="text-sm text-gray-500">GLA University 2023-2026</p>
                            </div>
                            <div className="border-t border-dashed border-gray-300 pt-4">
                                <p className="font-bold text-gray-800">
                                    Master of Computer Applications
                                </p>
                                <p className="text-sm text-gray-500">GLA University 2026-2028</p>
                            </div>
                        </div>

                    </div>
                    <div className="flex justify-center my-2">
                        <div className="relative transform -rotate-2
                        hover:rotate-0 transition-transform duration-500">
                            <div className="absolute -top-1 left-1/2 
                -translate-x-1/2 w-20 h-6 bg-yellow-200/80 rotate-3
                shadow-sm z-10"/>
                        <img src={about} alt="About" 
                        className='w-60 h-auto object-contain
                        drop-shadow-2xl'/>

                        </div>

                    </div>
                </div>
                </div>
                <div className='mt-12 flex flex-wrap items-center justify-center
                gap-6 text-center'>
                    <a href="#contact" className='px-8 py-3 bg-blue-900 text-white font-sketch md:text-lg text-sm rounded-md hover:-translate-y-1 transition-transform'
                    style={{boxShadow:'4px 4px 0 rgba(0,0,0,0.2)'}}
                    >
                        Let's Talk 
                    </a>
                    <a href="https://drive.google.com/file/d/1p7DvWqvosCwA0m475aK-5rZ8hyBKHG2X/view?usp=sharing" target="_blank" rel="noopener noreferrer" 
                    className='font-handwriting text-xl text-gray-700
                    hover:text-red-500 transition-colors border-b-2 border-dashed 
                    border-gray-400 hover:border-red-500 pb-1'>
                        Download CV 📄
                    </a>

                </div>
        </section>
    )
}

export default About
