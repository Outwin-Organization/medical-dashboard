import { BriefcaseMedical, HeartPulse, Stethoscope } from 'lucide-react'

function HeroImgBg() {
    return (
        <div className='absolute inset-0 pointer-events-none flex justify-center pt-30'>

            {/* lines */}
            <div className="absolute z-10 opacity-70 -rotate-[35deg]">
                <div className="bg-white/90 w-[400px] h-20 rounded-full mb-10 translate-x-10" />
                <div className='flex gap-6 items-center translate-x-15'>
                    <div className="bg-white/90 w-[300px] h-20 rounded-full" />
                    <div className="bg-white/90 w-30 h-20 rounded-full" />
                </div>
            </div>
            {/* items */}
            <div className=' w-full h-full justify-center items-center relative'>
                {/* Hear */}
                <div className="absolute top-10 left-40 z-20 animate-bounce [animation-duration:3s]">
                    <Stethoscope className='text-yellow-400 opacity-80 w-10 h-10 -rotate-12' />
                </div>
                {/* Heart */}
                <div className="absolute bottom-10 xl:left-30 left-10 z-20 animate-bounce [animation-duration:3s]">
                    <HeartPulse className='text-red-500 opacity-80 w-15 h-15' />
                </div>
                {/* CPR */}
                <div className="absolute z-20 bottom-40 xl:right-10 -right-10 animate-bounce [animation-duration:3s]">
                    <BriefcaseMedical className='text-white w-12 h-12 rotate-12' />
                </div>
            </div>
        </div>
    )
}

export default HeroImgBg
