import contact1 from '../assets/contact1.png'
import {
    ArrowRightIcon,
    EnvelopeIcon,
    LinkIcon,
    PhoneIcon,
} from '@heroicons/react/24/outline'

const Contact = () => {
    const contact=[
        {
            label:'Email',
            value:'prajwal.singh1908@gmail.com',
            Icon:EnvelopeIcon,
            color:'blue',
            link:'mailto:prajwal.singh1908@gmail.com'
        },
        {
            label:'Phone',
            value:'+91 7302297903',
            Icon:PhoneIcon,
            color:'green',
            link:'tel:+917302297903'
        },
        {
            label:'Linkedin',
            value:"Let's Connect Professionally ",
            Icon:LinkIcon,
            color:'Amber',
            link:'https://www.linkedin.com/in/prajwal-singh-1908'
        },
    ];
    const colorMap={
        blue:{
            text:'text-blue-900',
            tape:'bg-blue-300/80',
            frame:'bg-blue-300',
        },
        green:{
            text:'text-green-900',
            tape:'bg-green-300/80',
            frame:'bg-green-300',
        
        },
        Amber:{
            text:'text-amber-900',
            tape:'bg-amber-300/80',
            frame:'bg-amber-300', 
        },
    };

    return (
        <div
            id='contact'
            className='relative pl-24 pr-8 md:pr-16 py-12 md:py-16'>
                <div className='absolute top-6 right-8 font-handwriting 
      text-red-500 text-xl'>
                Contact Me 📞
            </div>
             <div className='mb-12'>
                <h2 className='font-handwriting text-5xl md:text-6xl font-bold text-blue-900 relative inline-block'>
                    Get in Touch 📬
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
                <p className='font-handwriting text-2xl text-gray-700 mt-4
                max-w-2xl'>
                    Feel free to reach out to me via email, phone and Linkedin.
                </p>
        </div>
        <div className='grid md:grid-cols-5 gap-10 items-center'>
            <div className='md:col-span-2 md:order-2 flex justify-center'>
                <img
                    src={contact1}
                    alt="Contact"
                    className='w-80 h-auto object-contain transform
                    -rotate-2 hover:rotate-2 transform duration delay-500
                    drop-shadow-2xl'
                />
            </div>
            <div className="md:col-span-3 md:order-1 space-y-5">
                {contact.map((item)=>{
                    const c=colorMap[item.color];
                    const Icon=item.Icon;
                    return(
                        <a
                            key={item.label}
                            href={item.link}
                            className={`group flex items-center gap-4
                                bg-white p-4 rounded-lg shadow-md border-2 ${c.frame}
                               hover:shadow-xl hover:translate-y-1 transition-all
                               duration-300 relative`}>
                                <div className={`absolute -top-2.5 right-6
                                    w-14 h-5 ${c.tape} rotate-2 shadow-sm`}></div>
                                    <div className="shrink-0 w-14 h-14 flex items-center
                                    justify-center bg-yellow-100/70 rounded-md
                                    border border-dashed border-amber-400">
                                    <Icon className={`w-6 h-6 md:w-7 md:h-7 ${c.text}`}/>
                                </div>
                                <div className="flex-1">
                                    <p className={`font-handwritten text-xl font-bold
                                        ${c.text} leading-none`}>
                                        {item.label}
                                    </p>
                                    <p className="font-sketch text-gray-700 text-base mt-1">
                                        {item.value}
                                    </p>

                                </div>
                                <ArrowRightIcon className={`hidden md:block w-6 h-6 ${c.text} opacity-50 group-hover:opacity-100
                                group-hover:translate-x-1 transition-all`}/>
                               </a>
                        )
                })}
                <div className="pt-4">
                    <p className="font-handwritten text-2xl text-gray-700 mb-4">
                        Or find me on
                    </p>
                    <div className="flex flex-wrap gap-4">
                        {['GitHub','LinkedIn','Instagram'].map((social) =>(
                            <a
                            key={social}
                            href='https://www.instagram.com/ssup_otaku_'
                            className='font-handwritten text-lg text-gray-700
                            px-4 py-1.5 bg-yellow-100/70 border border-dashed
                            border-amber-400 rounded-r-full
                            hover:bg-yellow-200/70 hover:-translate-y-1 transition-all'>
                                {social}
                            </a>
                        ))}
                    </div>

                </div>

            </div>
        </div>
        <div className="mt-14 relative bg-yellow-100/70 border-l-4
        border-amber-400 p-6 rounded-md shadow-sm transform rotate-1">
            <div className="absolute -top-2 left-8 w-16 h-4
            bg-yellow-300/70 rotate-2 shadow-sm">
            </div>
            <p className="font-handwritten text-2xl text-gray-800
            leading-snug text-center">
               Feel free to reach out. I'm open to connecting, collaborating, and exploring new opportunities. Let's build something great together! 🚀         
            </p>
            <div className="mt-5 flex justify-center">
                <a href='prajwal.singh1908@gmail.com'
                className="inline-flex items-center gap-2 md:px-8 py-3
                bg-blue-900 text-white font-sketch text-sm md:text-lg
                rounded-md hover: -translate-y-1 transition-transform"
                style={{boxShadow:'4px 4px 0 rgba(0,0,0,0.2)'}}>
                        Send Me an Email
                        <ArrowRightIcon className="w-5 h-5"/>
                </a>
            </div>
        </div>
        </div>
    )
}

export default Contact
