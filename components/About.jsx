import Button from "./Button"
import Pretitle from "./Pretitle"
import Image from "next/image"
import { motion } from "framer-motion"
import { fadeIn } from "@/public/assets/variants"

const About = () => {
  return (
  <div className="pt-16 xl:pt-32" id="about">
     <div className="container mx-auto">
        <div className="flex flex-col gap-12 xl:gap-0 xl:flex-row xl:items-center">
         {/** text */}
         <div className="flex-1">
           <motion.div 
             variants={fadeIn("right", 0.2)}
             initial="hidden"
             whileInView="show" 
             viewport={{once: false, amount: 0.8}}
             className="max-w-[33.75rem]">
             {/** pre-title */}
              <Pretitle text="About us"/>
              <h2 className="h2 mb-6">Focused on Excellence In Every Project</h2>
              <p className="mb-11">
                Our unwavering commitment to excellence drives us to deliver exceptional results, ensuring that every project we undertake is a masterpiece of craftsmanship and innovation
                </p>
                <div className="flex flex-col text-right mb-10" style={{ width: 'fit-content' }}>
                  <div className="w-[154px] h-[38px] relative">
                    <Image
                      src="/assets/img/about/signature.svg"
                      fill
                      alt=""
                      sizes="154px"
                    />
                  </div>
                  <p>Company CEO</p>
                </div>
                {/** btn */}
                <Button text="Contact Us"/>
           </motion.div>
         </div>
         {/** img */}
         <motion.div
          variants={fadeIn("left", 0.4)} initial="hidden" whileInView="show" 
          viewport={{once: false, amount: 0.8}}
         className="flex-1 xl:flex xl:justify-center">
            <div className="xl:w-[27.75rem] xl:h-[30.813rem] relative">
              {/** bg */}
              <div className="xl:flex w-[27.75rem] h-[30.813rem] bg-accent absolute -top-4 -left-4 -z-10">
              </div>
              <div className="w-full h-full relative">
                <Image
                  src={"/assets/img/about/img.jpg"}
                  fill
                  alt="about section photo"
                  sizes="(max-width: 1280px) 100vw, 27.75rem"
                />
              </div>
            </div>
         </motion.div>
        </div>
     </div>
  </div>
  )
}

export default About    