
const Footer = () => {
    const year = new Date().getFullYear();
  return (
    <footer className="relative pl-24 pr-8 md:pr-16 py-10 border-t
    border-dashed border-blue-300">
        <div className="flex flex-col md:flex-row items-center
        justify-between gap-6">
            <div className="text-center md:text-left">
                <p className='font-handwritten text-2xl text-blue-900'>
                    Thanks for reading!
                </p>
                <p className='font-sketch text-sm text-gray-600 mt-1'>
                    @{year}Prajwal Singh . All rights reserved
                </p>
            </div>
            <div className="flex flex-wrap items-center md:gap-3">
                <span className="font-sketch text-sm">Made with</span>
                <span className='font-handwritten text-sm'>❤️</span>
                <span className='font-sketch text-sm text-gray-500'>and lots of coffe ☕️</span>
            </div>
            <a href='#home'
            className='font font-handwritten text-lg text-gray-700
            hover:text-red-500 transition-color border-b-2
            border-dashed border-gray-400 hover:border-red-500 pb-0.5'>
                Back to top ⤴︎

            </a>
        </div>
    </footer>
  )
}

export default Footer
