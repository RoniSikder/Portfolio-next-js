import Image from 'next/image'

function Contact_us_button() {
  return (
    <div>
        <div>
            <Image src='/tilth-arrow.png' height={50} width={50} alt='link indexing arrow'/>
        </div>
        <div>
            Contact Me
        </div>
    </div>
  )
}

export default Contact_us_button