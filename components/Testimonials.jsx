import Image from 'next/image'
import Button from './Button'
import Pretitle from './Pretitle'
import Slider from './Slider'

import { motion } from 'framer-motion'
import { fadeIn } from '@/public/assets/variants' 

const Testimonials = () => {
  return (
    <section className='pt-12 xl:pt-30 pb-8'>
       <div className='container mx-auto'>
         <div className='flex flex-col xl:flex-row relative'>
           {/** text */}
           <motion.div 
             variants={fadeIn("right", 0.2)} initial="hidden" whileInView="show" 
           viewport={{once: false, amount: 0.2}}
           className='flex-1 max-w-[30.25rem] xl:pt-[3.375rem] mb-12 xl:mb-0 pr-4'>
              <Pretitle text="Testimonials"/>
              <h2 className='h2 mb-6'>Built On Trust, Proven By Results</h2>
              <p className='mb-10 max-w-[26.25rem]'>
                From homes to commercial spaces, our clients share their experiences of working with us. See how we've helped them bring thair dreams to live with expert craftsmanship
              </p>
              <Button text="Work with us"/>
           </motion.div>
           {/** img & slider */}
           <motion.div 
             variants={fadeIn("left", 0.2)} initial="hidden" whileInView="show" 
            viewport={{once: false, amount: 0.2}}
            className='flex-1'>
             <div className='relative hidden xl:flex xl:w-[35.625rem] xl:h-[36.25rem]'>
               <Image 
                 src="/assets/img/testimonials/img.jpg"
                 fill
                 alt="testimonials"
                 className='w-full h-full object-cover'
                 quality={100}
               />
             </div>
             <motion.div
              variants={fadeIn("left", 0.1)} initial="hidden" whileInView="show" 
              viewport={{once: false, amount: 0.2}}
             className='xl:absolute xl:bottom-0 xl:right-[10rem] relative max-w-max'>
              {/** qoute image icon */}
              <Image
                 src="/assets/img/testimonials/quote.svg"
                 width={54}
                 height={54}
                 alt="quote"
                 className="absolute z-20 -top-4 left-[3.75rem]"
              />
               <Slider />
             </motion.div>
           </motion.div>
         </div>
       </div>
    </section>
  )
}

export default Testimonials 