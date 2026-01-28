import Image from "next/image"
import Link from "next/link"
import Pretitle from "./Pretitle"

import { RiArrowRightUpLine, RiCheckboxCircleFill } from "react-icons/ri"

const workData = [
  {
     img: "/assets/img/work/restoration.jpg",
     name: "restoration",
     describtion: "Restoring spaces.",
     href: "#",
  },
  {
     img: "/assets/img/work/construction.jpg",
     name: "construction",
     describtion: "Building with precision.",
     href: "#",
  },
  {
     img: "/assets/img/work/renovation.jpg",
     name: "renovation",
     describtion: "Revitalizing spaces.",
     href: "#",
  },
  {
     img: "/assets/img/work/consulting.jpg",
     name: "consulting",
     describtion: "Providing expert guidance.",
     href: "#",
  },
]

import { motion } from "framer-motion"
import { fadeIn } from "@/public/assets/variants"

const Work = () => {
  return (
    <div className="pt-16 xl:pt-32 pb-10" id="projects">
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn("up", 0.2)} initial="hidden" whileInView="show" 
           viewport={{once: false, amount: 0.2}}
        className="text-center max-w-[33.75rem] mx-auto xl:mb-20">
          <Pretitle text="Our Work" center={true} />
          <h2 className="h2 mb-3">Discover Our Works</h2>
          <p className="mb-11 max-w-[30rem] mx-auto">
            Providing expert services designer to deliver quality and innovation in every project we undertake
          </p>
        </motion.div>
      </div>
      <motion.div 
        variants={fadeIn("up", 0.3)} initial="hidden" whileInView="show" 
        viewport={{once: false, amount: 0.2}}
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        {workData.map((item, index) => (
        <div key={index} className="w-full h-[30.75rem] flex-1 relative overflow-hidden group flex justify-center">
            <Image 
             src={item.img}
             fill 
             className="object-cover" 
             alt="best contractors"
             quality={100}
             />
             <div className="w-[90%] h-[5.25rem] bg-primary absolute bottom-4 flex justify-between items-center text-white md:translate-y-[6.75rem] md:group-hover:translate-y-0 transition-all duration-500">
              <div className="pl-8">
                  <h4 className="text-white font-primary  font-semibold tracking-[0.063rem] uppercase">
                  {item.name}
                  </h4>
                <div className="flex items-center gap-1">
                   <RiCheckboxCircleFill className="text-accent text-xl"/>
                   <p>{item.describtion}</p>
                </div>   
              </div>
               <Link 
               href={item.href}
                className="w-[2.75rem] xl:h-[3.75rem] xl:w-[3.75rem] h-[2.75rem] bg-accent text-primary text-2xl flex items-center justify-center absolute right-3">
                  <RiArrowRightUpLine />
                </Link>
             </div>
        </div>
      ))}

      </motion.div>
    </div>
  )
}

export default Work 