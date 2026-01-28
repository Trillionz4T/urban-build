import Link from "next/link"

import {
    RiFacebookFill,
    RiInstagramFill,
    RiLinkedinFill,
    RiTwitterXFill,
} from "react-icons/ri"

const socials = [
    {
        icon: <RiFacebookFill />,
        link: "https://www.facebook.com/",
    },
    {
        icon: <RiInstagramFill />,
        link: "https://www.instagram.com/",
    },
    {
        icon: <RiLinkedinFill />,
        link: "https://www.linkedin.com/",
    },
    {
        icon: <RiTwitterXFill />,
        link: "https://twitter.com/",
    },
]

const Socials = ({ containerStyles, iconStyles }) => {
  return (
    <div className={`${containerStyles}`}>
        {socials.map((item, index) => (
            <Link key={index} href={item.link} target="_blank">
                <div className={`${iconStyles}`}>{item.icon}</div>
            </Link>
        ))}
    </div>
  )
}

export default Socials