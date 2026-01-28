import React from 'react'
import { RiArrowRightUpLine } from 'react-icons/ri'

const Button = ({text}) => {
  return (
    <button className='w-[13.125rem] h-[3.375rem] py-[0.313rem] pl-[0.626rem] pr-[0.313rem] flex items-center justify-between min-w-[12.5rem] group bg-accent'>
        <div className='flex-1 text-center tracking-[0.075rem] font-primary font-bold text-primary text-sm uppercase'>
            {text}
        </div>
        <div className='w-11 h-11 bg-primary flex items-center justify-center'>
            <RiArrowRightUpLine className='text-white text-xl group-hover:rotate-45 transition-all duration-200'/>
        </div>
    </button>
  )
}

export default Button   