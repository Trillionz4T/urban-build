import Pretitle from "./Pretitle"
import { motion } from "framer-motion"
//import { fadeIn } from "@/variants"
import FaqItem from "./FaqItem"
 
import { fadeIn } from "@/public/assets/variants" 

const faqItemsData = [
  {
    title: "How long does a construction project usually take?",
    description: "Timelines vary based on project size and complexity. We'll provide you with an estimate based on your specific requirements.",
  },
  {
    title: "What materials do you use?",
    description: "We use high-quality materials that meet industry standards and ensure durability and performance.",
  },
  {
    title: "Do I need permits for my projects?",
    description: "Yes, permits are required in certain areas to ensure safety and compliance. We'll guide you through the process and provide you with the necessary permits.",
  },
  {
    title: "Can I make changes after construction starts?",
    description: "Yes, we understand that changes may be necessary after construction. We'll work with you to ensure a smooth transition and minimal disruption to your project.",
  },
  {
    title: "How much will my construction project cost?",
    description: "We offer competitive pricing based on project size and complexity. We'll provide you with a detailed cost estimate.",
  },
  {
    title: "How do ensure quality and safety on-site?",
    description: "We have a robust quality control system in place to ensure the highest standards of safety and quality.",
  },
]

//animation variants for FAQ items
const faqItemVariants = {
  hidden: { opacity: 0, y: 30 },

  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.3,
    }, //staggered animation
  }),
}

const Faq = () => {
  return (
    <section className="pt-16 xl:pt-32 pb-12">
        <div className="container mx-auto">
          {/** text */}
           <motion.div 
            variants={fadeIn("up", 0.2)} initial="hidden" whileInView="show" 
            viewport={{once: false, amount: 0.2}}
            className="text-center max-w-[33.75rem] mx-auto xl:mb-20">
             <Pretitle text="Faq" center={true}/>
             <h2 className="h2 mb-3">Got Questions? We've Got You Covered</h2>
             <p className="mb-11 max-w-[30rem] mx-auto">
               From project planning to final touches, we've got you covered. Our team is here to help you every step of the way.
             </p>
           </motion.div>
           {/** faq items */}
             <ul className="w-full flex flex-col">
               {faqItemsData.map((item, index) => (
                 <motion.li
                   variants={faqItemVariants} initial="hidden" whileInView="visible"
                   viewport={{once: false, amount: 0.8}}
                   key={index}
                   custom={index}
                   >
                   <FaqItem 
                   title={item.title} 
                   description={item.description}/>
                 </motion.li>
                ))}
             </ul>
        </div>
    </section>
  )
}

export default Faq  