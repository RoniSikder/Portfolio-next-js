import Image from 'next/image'
import { GeistSans } from 'geist/font/sans'; 

function Logo() {
    return (
        <div className='flex justify-between items-center w-[22vw]'>
            <div className=''>
                <Image src='/icon.png' alt='Sigma_Logo' width={110} height={50} />
            </div>
            <div className={`${GeistSans.className} text-[100px] font-medium leading-none text-clip`}> Roni Sikder </div>
        </div>
    )
}

export default Logo