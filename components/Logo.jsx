import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


const Logo = () => {
  return (
    <Link href=''>
        <Image src="/assets/logo.svg" alt="logo" width={230} height={48}/>
    </Link>
  )
}

export default Logo 