import cc from '../assets/cc.png'
import image from '../assets/image.png'
import imageslider from '../assets/imageslider.png'
const Projects = () => {
  const project = [
    {
      title: 'Currency Converter Web',
      description: 'A responsive Currency Converter web application built using HTML, CSS, and JavaScript. It allows users to convert amounts between different currencies with an easy-to-use interface. The project focuses on JavaScript functionality, DOM manipulation, and interactive front-end development.',
      tag: ['HTML5, CSS3, JavaScript'],
      color: 'blue',
      image: cc,
      link: '#'
    },
    {
      title: 'Image Slider web',
      description: 'A responsive and animated image slider built using HTML, CSS, and JavaScript, featuring smooth transitions and interactive navigation for an engaging user experience.',
      tag: ['HTML5, CSS3, JavaScript'],
      color: 'red',
      image: imageslider,
      link: '#'
    },
    {
      title: 'Drop',
      description: 'An interactive paper notes project built using HTML, CSS, and JavaScript, allowing users to drag, move, and rotate paper elements dynamically.',
      tag: ['HTML5, CSS3, JavaScript'],
      color: 'amber',
      image: image,
      link: '#'
    },
  ];
  const colorMap ={
    blue:{
        text :'text-blue-900',
        tape:'bg-blue-300/80',
        tag:'bg-blue-50 border-blue-300 text-blue-800',
        frame:'border-blue-300'
    },
    red:{
        text :'text-red-600',
        tape:'bg-red-300/80',
        tag:'bg-red-50 border-red-300 text-red-800',
        frame:'border-red-300'
    },
    amber:{
        text :'text-amber-900',
        tape:'bg-amber-300/80',
        tag:'bg-amber-50 border-amber-300 text-amber-800',
        frame:'border-amber-300'
    },
  };
  const rotations =['-rotate-2','-rotate-1','-rotate-2','-rotate-1',
    '-rotate-2','-rotate-1'];
  return (
    <section id='projects'
    className='relative pl-24 pr-8 md:pr-16 md:py-16'>
      <div className='absolute top-6 right-8 font-handwriting 
      text-red-500 text-xl'>
        🚀 My Projects 
      </div>
      <div className='mb-12'>
        <h2 className='font-handwritten text-4xl md:text-6xl
        font-bold text-blue-900 relative inline-block'>
          Projects 🛠️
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
        <p className='font-sketch text-lg text-gray-600 mt-4
        max-w-2xl'>
          A collection of projects I've built in my free time to improve my skills, explore 
          new technologies, and turn ideas into reality using HTML, CSS, JavaScript, React.js, and Tailwind CSS. 💻✨
        </p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-9'>
        {project.map((project,i)=>{
          const c=colorMap[project.color];
          return(
            <a
            key={project.title}
            href={project.link}
            className={`group relative bg-white p-8 pb-20
              shadow-lg border-2 ${c.frame} hover:shadow-2xl
              hover:-translate-y-2 transition-all duration-300
              transform ${rotations[i]} hover:rotate-0`}
            >
              <div className={`absolute -top-3 left-1/2
                -translate-x-1/2 w-20 h-6 ${c.tape}
                rotate-1 shadow-sm z-20`}>
              </div>
              <div className='relative w-full aspect-4/3
              overflow-hidden bg-gray-100'>
                <img src={project.image} alt={project.title} 
                className='w-full h-full object-cover 
                group-hover:scale-105 transition-transform duration-500'/>
              </div>
              <div className='px-2 pt-3 pb-1 text-center'>
                <h3 className={`font-handwritten text-2xl font-bold`}>
                  {project.title}
                </h3>
                <p className= 'font-sketch text-sm text-gray-600 mt-2 leading-snug'>
                  {project.description}
                </p>
                <div className='flex flex-wrap justify-center gap-2 mt-3'>
                  {project.tag.map((tag)=>(
                    <span key={tag} 
                    className={`text-[10px] font-sketch
                      px-2 py-1 rounded border border-dashed ${c.tag}`}>
                      {tag}
                    </span>
                  ))}
                  <span className={`absolute bottom-6 right-3
                    font-handwritten text-sm ${c.text} opacity-70`}>
                    #{String(i+1).padStart(2,'0')}
                  </span>

                </div>
              </div>
            </a>
          )
        })}

      </div>
      <div className='mt-14 text-center'>
        <p className='font-handwritten text-2xl text-gray-700
        mb-4'>
          Want to See more?👀
        </p>
        <a href='https://github.com/prajwalsingh1' target='_blank' rel='noopener noreferrer'
        className=' inline-block px-8 py-3 bg-blue-900 text-white
        font-sketch text-lg rounded-md hover:translate-y-1 transition-transform'
        style={{boxShadow:'0 4px 6px rgba(0,0,0,0.1)'}}>
          Visit My GitHub 🐙
        </a>

      </div>
    </section> 
  )
}

export default Projects
