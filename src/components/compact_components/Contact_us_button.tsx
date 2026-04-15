import Image from 'next/image'
import { ArrowUpLeft } from 'lucide-react';

function Contact_us_button() {
  return (
    <div className='flex justify-center items-center'>
        <div className='border border-white rounded-[30px] p-[10px] text-xl'>
            <ArrowUpLeft />
        </div>
        <div className='border border-white rounded-[30px] p-[10px] text-xl font-light'>
            Contact Me
        </div>
    </div>
  )
}

export default Contact_us_button