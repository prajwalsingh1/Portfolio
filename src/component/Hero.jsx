import hero from "../assets/hero.png";
const Hero = () => {
    return (
        <section
            id="home"
            className='relative px-4 sm:px-8 md:px-16 lg:pl-24 lg:pr-10 py-16 md:py-20'>
            <div className='absolute top-6 right-8 font-handwritten text-red-500 text-3xl'>
                {new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })}
            </div>
            <div className='flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12'>
                <div className='flex-1 w-full md:max-w-xl space-y-6'>
                    <p className='font-handwriting text-2xl md:text-3xl text-blue-600'>
                        Hello there!
                    </p>
                    <h1 className='font-handwriting text-5xl md:text-7xl font-bold text-gray-800 leading-tight'>
                        I'm {''}
                        <span className='relative inline-block text-blue-800'>
                            Prajwal Singh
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
                        </span>
                    </h1>
                    <div className="font-sketch text-lg md:text-sm text-gray-700
            space-y-2 max-w-lg">
                        <p className="flex items-start gap-2">
                            <span className="text-red-500 mt-1">✏️</span>
                            <span>
                                A passionate <strong>Front-End Developer</strong>
                               <br/>Passionate Front-End Developer focused on building responsive, interactive, and visually appealing web experiences using modern web technologies.
                            </span>
                        </p>

                        <p className="flex items-start gap-2">
                            <span className="text-red-500 mt-1">✏️</span>
                            <span>
                                A Passionate<strong>Cyber Security</strong>
                               <br/>I am a passionate Cyber Security Enthusiast interested in learning about network security, ethical hacking, and protecting digital systems.
                            </span>
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <a 
                        href="#projects"
                        className="group relative px-8 py-3 bg-blue-900
                         text-white font-sketch text-lg rounded-md 
                         shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 active:translate-y-0"
                        style={{
                            boxShadow:'4px 4px 0 rgba(0,0,0,0.2)'
                        }}>
                            <span>View My Work</span>
                        </a>
                        <a href="#contact"
                         className="px-8 py-3 bg-transparent border-2 border-dashed border-blue-900
                         text-blue-900 font-sketch text-lg rounded-md hover:bg-blue-900 hover:text-white
                         transition-all hover:-translate-y-1 ">
                            📩 Contact Me
                        </a>
                    </div>
                    <div className="flex gap-4 pt-6">
                        {['GitHub','LinkedIn','Instagram'].map((social)=>(
                            <a href="#" key={social}
                            className="font-handwriting text-lg text-gray-600 hover:text-red-500
                            transition-colors border-b-2
                            border-transparent hover:border-red-500">
                                {social}
                            </a>
                        ))}
                    </div>
                </div>
                <div className="w-full max-w-[280px] md:max-w-[340px] shrink-0 md:ml-auto">
                    <div 
                        className="relative bg-white p-3 pb-12 shadow-xl
                        transform rotate-3 hover:rotate-0 transition-transform
                        duration-500"
                        style={{boxShadow:'0 10px 25px rgba(0,0,0,0.2)'}}
                    >
                        <div className="absolute -top-3 left-1/2
                        -translate-x-1/2 w-20 h-6 bg-yellow-200
                        rotate-3 shadow-sm"></div>
                        <div
                        className="w-full h-56 md:h-80 bg-linear-to-br
                        from-blue-200 via-blue-100 to-amber-100
                        flex items-center justify-center overflow-hidden"
                        >
                         <img 
                         src={hero} 
                         alt="Hero" 
                         className="w-full h-full object-cover"
                         />
                        </div>
                        <p className="absolute bottom-3 left-0 right-0
                        text-center font-handwriting text-gray-700 text-xl">
                            It's me 😊
                        </p>
                       
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero
