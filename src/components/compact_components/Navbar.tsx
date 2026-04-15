import Image from 'next/image'
import Logo from './Logo'
import Contact_us_button from './Contact_us_button'

function Navbar() {
  return (
    <div className='flex justify-between items-center p-[20px]'>
      <div>
        <Logo />
      </div>
      <div className='text-xl font-light flex'>
        <div className='mx-[2vw]'>
          <div>Experience</div>
          <div>Skills & Dev</div>
          <div>Projects</div>
        </div>
        <div className='mx-[2vw]'>
          <div>Blogs (Coming Soon)</div>
          <div>Academics</div>
        </div>
      </div>
      <div>
        <Contact_us_button />
      </div>
    </div>
  )
}

export default Navbar