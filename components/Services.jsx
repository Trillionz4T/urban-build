"use client"

import { useState } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs"
import Image from "next/image"
import Button from "./Button"
import Pretitle from "./Pretitle"

import { motion } from "framer-motion"
import { fadeIn } from "@/public/assets/variants"
 
import {
  PiWallFill,
  PiPaintRollerFill,
  PiWrenchFill,
  PiUserGearFill
} from "react-icons/pi"

const serviceData = [
  {
    name: "construction",
    icon: <PiWallFill />,
    title: "Construction Services",
    describtion: "We build with precision and innovation, ensuring that every structure is strong,reliable, and aesthetically pleasing. From foundations to finishing touches, our expertise transforms ideas into reality.",
    serviceList: [
      "Residential Builds",
      "Structural Design",
      "Site Prep.",
      "Concrete Work",
      "Framing & Roofing",
      "Interior Finish"
    ],
    thumbs: [
      { url: "/assets/img/services/thumb-1.jpg", alt: "thumb-1" },
      { url: "/assets/img/services/thumb-2.jpg", alt: "thumb-2" },
    ]
  },
  {
    name: "renovation",
    icon: <PiPaintRollerFill />,
    title: "Renovation Services",
    describtion: "Revitalizing spaces with innovation and creativity, our renovation services bring new life to old buildings, restoring their beauty and functionality.",
    serviceList: [
      "Kitchen Remodel",
      "Basement Finish",
      "Flooring Installation",
      "Energy Upgrades",
      "Capentry",
      "Painting"
    ],
    thumbs: [
      { url: "/assets/img/services/thumb-3.jpg", alt: "thumb-3" },
      { url: "/assets/img/services/thumb-4.jpg", alt: "thumb-4" },
    ]
  },
  {
    name: "restoration",
    icon: <PiWrenchFill />,
    title: "Restoration Services",
    describtion: "Restoring spaces with innovation and creativity, our renovation services bring new life to old buildings, restoring their beauty and functionality.",
    serviceList: [
      "Historic Restore",
      "Water Damage",
      "Fire Repair",
      "Structural Fix",
      "Mold Removal",
      "Roof Restored"
    ],
    thumbs: [
      { url: "/assets/img/services/thumb-5.jpg", alt: "thumb-5" },
      { url: "/assets/img/services/thumb-6.jpg", alt: "thumb-6" },
    ]
  },
  {
    name: "consulting",
    icon: <PiUserGearFill />,
    title: "Consulting Services",
    describtion: "Providing expert guidance and solutions, our consulting services empower businesses to navigate challenges and achieve success.",
    serviceList: [
      "Project Planning",
      "Costing",
      "Site Management",
      "Permits",
      "Sustainability",
      "Safety"
    ],
    thumbs: [
      { url: "/assets/img/services/thumb-1.jpg", alt: "thumb-1" },
      { url: "/assets/img/services/thumb-3.jpg", alt: "thumb-3" },
    ]
  },
]

const fadeInVariant = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration:0.4, delay: 0.2 } },
}

const Services = () => {

  const [activeTab, setActiveTab] = useState("construction")

  return (
     <section className="pt-16 xl:pt-32 pb-10" id="services">
         <div className="container mx-auto">
           <motion.div 
           variants={fadeIn("up", 0.2)} initial="hidden" whileInView="show" 
           viewport={{once: false, amount: 0.8}}
           className="text-center max-w-[33.75rem] mx-auto mb-20">
              <Pretitle text="Our Services" center={true}/>
              <h2 className="h2 mb-3">
                Solutions for all your construction needs
              </h2>
              <p className="mb-11 max-w-[30rem] mx-auto">
                Offering tailored construction solutions, from concept to completion, our team ensures every project is a masterpiece of craftsmanship and innovation
              </p>
           </motion.div>

           {/** tabs */}
           <motion.div
           variants={fadeIn("up", 0.3)} initial="hidden" whileInView="show" 
           viewport={{once: false, amount: 0.2}}
           >
              <Tabs
         defaultValue="construction" 
        onValueChange={(value) => setActiveTab(value)}
        className="flex flex-col xl:flex-row w-full gap-[1.875rem]"
        >
        <TabsList className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-[1.875rem] w-full h-full rounded-none p-0 bg-transparent xl:w-[21.563rem]">
          {serviceData.map((item) => (

          <TabsTrigger
            key={item.name}
            value={item.name}
            className="w-full rounded-none h-[6.25rem] flex items-center relative shadow-custom p-0 outline-none"
            >
              <div className={`w-[6.25rem] h-[6.25rem] flex items-center justify-center absolute left-0 ${
                activeTab === item.name
                ? "bg-primary text-white"
                : "bg-accent text-primary"
              }`}>
                <div className="text-4xl">{item.icon}</div>
              </div>
              <div className="uppercase font-primary text-base font-semibold tracking-[0.038rem] w-[6.25rem] ml-16">
                {item.name}
              </div>
          </TabsTrigger>

        ))}
        </TabsList>
        {/** tabs content */}
           <div className="flex-1 bg-white shadow-custom h-[30.625rem] p-[1.875rem]">
              {serviceData.map((item) => (
                <TabsContent
                  key={item.name}
                  value={item.name}
                  className="m-0"
                > 
                <motion.div 
                variants={fadeInVariant} initial="hidden" whileInView="show"
                exit="hidden"
                className="flex flex-col md:flex-row gap-[1.875rem]">
                  {/** images */}
                  <div className="flex md:flex-col gap-5 xl:gap-[1.875rem]">
                     {item.thumbs.map((thumb, index) => (
                       <div key={index} className="relative w-[8.75rem] xl:w-[12.5rem] h-[8.75rem] xl:h-[12.5rem]">
                           <Image src={thumb.url} fill sizes="(max-width: 768px) 8.75rem, 12.5rem" alt={thumb.alt}/>
                       </div>
                     ))}
                  </div>
                  {/** text & button */}
                  <div>
                    <div>
                       <h3 className="h3 mb-6">{item.title}
                       </h3>
                       <p className="mb-10">{item.describtion}</p>
                      {/** service list */}
                      <ul className="grid grid-cols-2 gap-4 mb-12">
                        {item.serviceList.map((service, index) => (
                          <li key={index} className="flex items-center gap-4">
                           <div className="w-[0.375rem] h-[0.375rem] bg-accent"></div>
                           <div className="capita;ize font-medium text-primary">
                            {service}
                           </div>
                          </li>
                        ))}
                      </ul>
                      {/** btn */}
                      <Button text="Read More"/>
                    </div>
                  </div>
                </motion.div>
                </TabsContent>  
              ))}
           </div>
               </Tabs>
           </motion.div>
    

         </div>
     </section> 
  ) 
}

export default Services 