import React, { useState } from 'react'
import { RiSubtractFill, RiAddFill } from 'react-icons/ri'

const FaqItem = ({ title, description }) => {
    const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='w-full border-b'>
        <div className='flex items-center justify-between py-6'>
            <h4 className='h4 max-w-[18.75rem] sm:max-w-md md:max-w-max'>
             {title}
            </h4>
            <button className='w-[2.75rem] h-[2.75rem] bg-accent flex items-center justify-center' onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? (
                <RiSubtractFill 
                className={`text-primary text-2xl transition-opacity duration-700 ${isOpen ? "opacity-100" : "opacity-0" }`}/> 
                 ) : (
                <RiAddFill 
                 className={`text-primary text-2xl transition-opacity duration-700 ${isOpen ? "opacity-0" : "opacity-100" }`}
                />
                 )
                } 
            </button>
        </div>

        {/** describtion */}
        <div
         className={`${
            isOpen 
            ? "max-h-[12.5rem] opacity-100 transition-all duration-500 ease-in-out" : "max-h-0 opacity-0 transition-all duration-300 ease-in-out overflow-hidden"
         }`}
        >
            <p className='pb-8 flex items-center max-w-[53.75rem]'>
                {description}
            </p>
        </div>
    </div>
  )
}

export default FaqItem    