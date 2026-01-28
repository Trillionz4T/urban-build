import { 
    Select, 
    SelectContent, 
    SelectGroup, 
    SelectItem, 
    SelectLabel, 
    SelectTrigger, 
    SelectValue } from "@/components/ui/select"

import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import  Button from "./Button"

const Form = () => {
  return (
    <form className="flex flex-col">
        <div className="flex flex-col gap-[1.25rem] mb-[1.25rem]">
            <Input type="fullname" placeholder="Full Name"/>
            <Input type="email" placeholder="Email Address"/>
            <div className="flex flex-col xl:flex-row gap-[1.25rem]">
                <Input type="phone" placeholder="Phone Number"/>
                <Select>
                    <SelectTrigger className="w-full rounded-none h-[3.375rem] text-secondary outline-none">
                        <SelectValue placeholder="Select a service"></SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup className="bg-white">
                             <SelectLabel className="text-md font-semibold">
                                Select a service
                             </SelectLabel>
                            <SelectItem value="construction">Construction</SelectItem>
                            <SelectItem value="renovation">Renovation</SelectItem> 
                            <SelectItem value="restoration">Restoration</SelectItem>
                            <SelectItem value="consulting">Consulting</SelectItem> 
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </div>
        <div className="flex flex-col gap-6">
            {/** textarea */}
            <Textarea placeholder="Your message" className="h-[11.25rem] resize-none rounded-none"/>
            {/** btn */}
            <Button text="Send Message">Send message</Button>
        </div>
    </form>
  )
}

export default Form