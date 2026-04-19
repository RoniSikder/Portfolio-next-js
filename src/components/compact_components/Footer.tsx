import { GeistSans } from 'geist/font/sans'; 

function Footer() {
  return (
    <div className='h-[100vh]'>
        <div className='h-[58vh]'>Social Handel Ribbon</div>
        <div className={`${GeistSans.className} flex justify-between`}>
            <div className='w-[80vw] text-[24vw] h-[42vh] border truncate leading-none p-0'>
                SIGMA
            </div>
            <div>
                <ul>
                    <li>Terms & Conditions</li>
                    <li>Privacy Policy</li>
                    <li>Cookies Policy</li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Footer