import Image from 'next/image'
import Logo from './Logo'
import Contact_us_button from './Contact_us_button'

function Navbar() {
  return (
    <div className='flex justify-between border border-white border-2 items-center p-[20px]'>
        <div>
            <Logo/>
        </div>
        <div>Navbar</div>
        <div>
            <Contact_us_button/>
        </div>
    </div>
  )
}

export default Navbar