import { RiChatNewLine, RiMapPin2Line, RiSmartphoneLine } from 'react-icons/ri'
import Socials from './Socials'
import Form from './Form'

import { motion } from "framer-motion"
import { fadeIn } from "@/public/assets/variants"

const Contact = () => {
  return (
    <section className="pt-16 xl:pt-32 mb-8" id="contact">
        <motion.div 
          variants={fadeIn("up", 0.1)} initial="hidden" whileInView="show" 
          viewport={{once: false, amount: 0.2}}
        className='container mx-auto'>
           <div className='w-full xl:h-[45.625rem] shadow-custom p-4 xl:p-8 xl:px-[5.625rem] xl:py-[2.25rem] border-t-4 border-accent'>
             <div className='flex flex-col xl:flex-row h-full gap-[2.5rem] xl:gap-[5.625rem]'>
              {/** info */}
                <div className='w-full xl:max-w-[23.75rem] xl:pr-[4.375rem] xl:border-r xl:border-border/40 h-[40rem]'>
                 <h4 className='text-[1.625rem] font-primary font-bold mb-6'>
                   Contact Us
                 </h4>
               <p className='mb-10'>
                  You can reach us at our office located at 123 Main St, Anytown, USA. Our phone number is 555-555-5555, and our email address is <a href="mailto:info@example.com">info@example.com</a>. We're looking forward to hearing from you!
              </p>
              {/** contact items */}
              <div className='flex flex-col gap-[2.5rem] mb-16'>
                {/** contact item */}
                <div className='flex items-start gap-[1.25rem]'>
                  <div>
                    <RiChatNewLine className='text-accent text-[1.75rem]'/>
                  </div>
                  <div>
                    <h5 className='text-[1.25rem] font-primary font-semibold leading-none mb-2'>Chat With Us</h5>
                    <p className='mb-4'>Our friendly support team is here to help</p>
                    <p className='font-semibold text-primary'>hi@urbanbuild.com</p>
                  </div>
                </div>
                {/** location item */}
                <div className='flex items-start gap-[1.25rem]'>
                  <div>
                    <RiMapPin2Line className='text-accent text-[1.75rem]'/>
                  </div>
                  <div>
                    <h5 className='text-[1.25rem] font-primary font-semibold leading-none mb-2'>Our Office</h5>
                    <p className='mb-4'>You can reach us at our offices!</p>
                    <p className='font-semibold text-primary'>123 Main St, Anytown, USA</p>
                  </div>
                </div>
                {/** contact item */}
                <div className='flex items-start gap-[1.25rem]'>
                  <div>
                    <RiSmartphoneLine className='text-accent text-[1.75rem]'/>
                  </div>
                  <div>
                    <h5 className='text-[1.25rem] font-primary font-semibold leading-none mb-2'>Phone</h5>
                    <p className='mb-4'>Monday through Friday, 9am to 5pm</p>
                    <p className='font-semibold text-primary'>+1 (555)-555-5555</p>
                  </div>
                </div>
                <Socials 
                containerStyles="flex gap-[2.5rem]"
                iconStyles="text-primary text-[1.25rem]"
               />
              </div>
            </div>
                {/** form */}
                <div className='flex-1'>
                   <h2 className='h2 mb-3'>Request A Qoute</h2>
                   <p className='mb-9'>
                    If you have any questions or need a custom solution, please don't hesitate to reach out. We will get back to you as soon as possible.
                   </p>
                   <Form />
                </div>
             </div>
           </div>
        </motion.div>
    </section>
  )
}

export default Contact  