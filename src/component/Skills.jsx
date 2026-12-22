

const Skills = () => {
    const skillGroups = [
        {
            title: 'Frontend Development',
            color: 'blue',
            skills: [
                { name: 'HTML & CSS', level: 'Advanced' },
                { name: 'React.js', level: 'Beginner' },
                { name: 'Tailwind CSS', level: 'Intermediate' },
                { name: 'JavaScript', level: 'Intermediate' },
            ],
        },
        {
            title: 'Tool & Others',
            color: 'red',
            skills: [
                { name: 'Git & GitHub', level: 'Intermediate' },
                { name: 'VS Code', level: 'Advanced' },
                { name: 'Figma', level: 'Intermediate' },
                { name: 'REST API', level: 'Beginner' },
            ],
        },
        {
            title: 'Learning Now',
            color: 'amber',
            skills: [
                { name: 'Next.js', level: 'Intermediate' },
                { name: 'TypeScript', level: 'Beginner' },
                { name: 'Node.js', level: 'Intermediate' },
                { name: 'Cyber Security', level: 'Beginner' },
            ],
        },
    ];
    const colorMap = {
        blue: {
            text: 'text-blue-900',
            tape: 'bg-blue-300/80',
            frame: 'bg-blue-300',
            bar: 'bg-blue-500',
            barBg: 'bg-blue-100'
        },
        red: {
            text: 'text-red-900',
            tape: 'bg-red-300/80',
            frame: 'bg-red-300',
            bar: 'bg-red-500',
            barBg: 'bg-red-100'
        },
        amber: {
            text: 'text-amber-900',
            tape: 'bg-amber-300/80',
            frame: 'bg-amber-300',
            bar: 'bg-amber-500',
            barBg: 'bg-amber-100'
        }
    };

    const rotations = ['-rotate-2', '-rotate-1', '-rotate-1',
        '-rotate-2', '-rotate-1'];

    return (
        <section id='skills' className='relative pl-24 pr-8 md:pr-16 md:py-16'>
            <div className='absolute top-6 right-8 font-handwriting 
      text-red-500 text-xl'>
                My Skills 💻
            </div>
            <div className='mb-12'>
                <h2 className='font-handwriting text-5xl md:text-6xl font-bold text-blue-900 relative inline-block'>
                    My Skills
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

                    Constantly learning, building, and leveling up my tech stack. I enjoy exploring new technologies, sharpening my development skills, and turning ideas into practical solutions.
                    Always curious, always growing! 🚀
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {skillGroups.map((group, gi) => {
                    const c = colorMap[group.color];
                    return(
                        <div 
                        key={group.title}
                        className={`relative bg-white p-6 shadow-lg
                        border ${c.frame} transform ${rotations[gi]}
                        hover:rotate-0 transition-transform duration-300`}>

                            <div className={`absolute -top-2 left-1/2
                            -translate-x-1/2 w-20 h-6 ${c.tape} rotate-3 shadow-sm z-10`}/>
                             <h3 className={`font -handwriting text-2xl md:text-3xl font-bold ${c.text} text-center mb-6`}>
                                {group.title}
                                </h3>
                                <ul className="space-y-4">
                                    {group.skills.map((skill) => (
                                        <li key={skill.name} >
                                            <div className="flex justify-between items-center mb-1">
                                                <span className="font-sketch text-gray-700 text-base">
                                                    {skill.name}
                                                    </span>
                                                <span className="font-sketch text-gray-500 text-sm">
                                                    {skill.level}
                                                    </span>
                                            </div>
                                            <div className ={`w-full h-2 rounded-full
                                                ${c.barBg} overflow-hidden`} >
                                                    <div className={`h-full ${c.bar} rounded-full`}
                                                    style={{ width: skill.level === 'Beginner' ? '33%' : skill.level === 'Intermediate' ? '66%' : '100%' }}>
                                                    </div>

                                                    

                                            </div>
                                        </li>
                                    ))}
                                </ul>

                        </div>
                    )
                })}

            </div>
            <div className='mt-14 flex flex-wrap justify-center gap-3'>
                {['React','JavaScript','Node.js','Tailwind','Git'
                ,'Figma','TypeScript'
            ].map((tech) =>(
                <span
                key={tech}
                className="font-handwritten text-sm text-gray-700
                px-4 py-1.5 bg-yellow-100/70 vorder border-dashed
                border-amber-400 rounded-full hover:bg-yellow-200/70
                hover:-translate-y-1 transition-all">
                    {tech}
                    </span>
            ))}
            </div>
        </section>
    )
}

export default Skills
