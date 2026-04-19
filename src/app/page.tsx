import Navbar from "@/components/compact_components/Navbar"
import Footer from "@/components/compact_components/Footer"
import { GeistSans } from 'geist/font/sans';

export default function Home() {
  return (
    <>
      <div className={`${GeistSans.className}`}>
        <Navbar />
      </div>
      <div className="text-center">
        <h1>
          Hello There
        </h1>
      </div>
      <div>
        <Footer/>
      </div>
    </>

  );
}
