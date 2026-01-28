import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css";
import "swiper/css/navigation";
import SliderBtns from "./SliderBtns";

import Image from "next/image"


const Slider = () => {
  return (
    <Swiper className="bg-white shadow-custom w-full max-w-[39.375rem] h-[12.5rem]">
        {/** slide 1 */}
        <SwiperSlide>
            <div className="px-12 md:pl-[3.75rem] flex items-center gap-9 h-full">
                {/** avatar */} 
                <div className="relative hidden xl:flex w-[5.625rem] h-[5.625rem]">
                   <Image 
                   src="/assets/img/testimonials/avatar.jpg"
                   fill
                   className="object-contain"
                   alt="avatar"
                   quality={100}
                   />
                </div>
                {/** text */}
                <div className="flex-1 xl:max-w-[21.25rem] flex flex-col gap-2">
                   <p>Exceeded expectations on time, within budget and top quality work , highly recommend!</p>
                   <p className="font-semibold font-primary text-primary">Anna May</p>
                </div>
            </div>
        </SwiperSlide>
        {/** slide 2 */}
        <SwiperSlide>
            <div className="px-12 md:pl-[3.75rem] flex items-center gap-9 h-full">
                {/** avatar */} 
                <div className="relative hidden xl:flex w-[5.625rem] h-[5.625rem]">
                   <Image 
                   src="/assets/img/testimonials/avatar.jpg"
                   fill
                   className="object-contain"
                   alt="avatar"
                   quality={100}
                   />
                </div>
                {/** text */}
                <div className="flex-1 xl:max-w-[21.25rem] flex flex-col gap-2">
                   <p>Exceeded expectations on time, within budget and top quality work , highly recommend!</p>
                   <p className="font-semibold font-primary text-primary">Anna May</p>
                </div>
            </div>
        </SwiperSlide>
        {/** slide 3 */}
        <SwiperSlide>
            <div className="px-12 md:pl-[3.75rem] flex items-center gap-9 h-full">
                {/** avatar */} 
                <div className="relative hidden xl:flex w-[5.625rem] h-[5.625rem]">
                   <Image 
                   src="/assets/img/testimonials/avatar.jpg"
                   fill
                   className="object-contain"
                   alt="avatar"
                   quality={100}
                   />
                </div>
                {/** text */}
                <div className="flex-1 xl:max-w-[21.25rem] flex flex-col gap-2">
                   <p>Exceeded expectations on time, within budget and top quality work , highly recommend!</p>
                   <p className="font-semibold font-primary text-primary">Anna May</p>
                </div>
            </div>
        </SwiperSlide>

        {/* slider btns */}
       
            <SliderBtns />
       
    </Swiper>
  )
}

export default Slider   