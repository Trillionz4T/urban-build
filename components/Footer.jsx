import Image from 'next/image'
import Link from 'next/link'

import { motion } from "framer-motion"
import { fadeIn } from "@/public/assets/variants"

import {
  RiMapPin2Fill,
  RiPhoneFill,
  RiArrowRightLine,
  RiMailFill,
} from "react-icons/ri"

import Socials from "./Socials"
import { Input } from "./ui/input"

const Footer = () => {
  return (
    <motion.footer
      variants={fadeIn("up", 0.1)} initial="hidden" whileInView="show" 
      viewport={{once: false, amount: 0.1}}
    className='mt-16 xl:mt-32 bg-primary'>
       <div className='container mx-auto'>
           <div className='py-16 xl:py-[6.25rem] flex flex-col xl:flex-row gap-[3.75rem] xl:gap-[1.875rem]'>
            {/** logo & text */}
               <div className='flex-1'>
                  <Link href="/" className='flex mb-6'>
                      <Image src="/assets/logo.svg" alt="logo" width={230} height={48}/>
                  </Link>
                  <p className='text-border max-w-[16.875rem]'>
                    Providing expert services designed to deliver quality and innovation in every project we undertake
                  </p>
               </div>
               {/** contact */}
               <div className='flex-1 text-border'>
                <h4 className='h4 text-white mb-10'>
                  Contact
                  </h4>
                  <ul className='flex flex-col gap-6'>
                     <li className='flex items-center gap-4'>
                      <RiMapPin2Fill className='text-accent text-xl'/> 
                     <p>123 Main Street, Anytown, USA</p>
                     </li>
                     <li className='flex items-center gap-4'>
                      <RiPhoneFill className='text-accent text-xl'/> 
                     <p>+1 234 5678</p>
                     </li>
                     <li className='flex items-center gap-4'>
                      <RiMailFill className='text-accent text-xl'/> 
                     <p>email@gmail.com</p>
                     </li>
                  </ul>
               </div>
               {/** newsletter */}
               <div className='flex-1 text-border'>
                <h4 className='h4 text-white mb-10'>
                  Newsletter
                  </h4>
                   <p className='mb-9'>
                    Subscribe to our newsletter to stay up-to-date with the latest news and offers from Urban Build
                   </p>
                   {/** input */}
                   <div className='relative max-w-[23.125rem]'>
                     <Input 
                     type="email" placeholder="Enter your email"
                     className="bg-[#222427] h-16 w-full pl-7 rounded-none outline-none flex items-center"
                     />
                     <button
                      className='bg-accent w-12 h-12 absolute right-2 top-2 bottom-2 text-primary text-xl flex items-center justify-center'
                     >
                       <RiArrowRightLine />
                     </button>
                   </div>
               </div>
           </div>
       </div>
       {/** COPYRIGHT */}
       <div className='container mx-auto py-12 xl:px-0 border-t border-border/10 flex flex-col gap-6 xl:flex-row items-center justify-between'>
           <p className='text-border'>
            © {new Date().getFullYear()} Urban Build. All rights reserved
            </p>
            <Socials 
            containerStyles="flex text-white gap-6"
            iconStyles="hover:text-accent transition-all"
            />
       </div>
    </motion.footer>
  )
}

export default Footer   