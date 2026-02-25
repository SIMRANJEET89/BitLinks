import Image from "next/image";
import localFont from 'next/font/local'
import Link from "next/link";


const poppins = localFont({
  src: "./fonts/DMSans-Bold.ttf",
  variable: "--font-poppins",
  weight: "100 900"
})

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className={`text-3xl font-bold ${poppins.className}`}>The best URL Shortener in the market</p>
          <p className="px-16 text-center">We are the most straightforward URL Shortener in the word. Most of the url shorteners will track you or ask you to give your details for login. we understand your needs and hance we have created this URL shortener</p>
        <div className='flex gap-3 justify-start '> 
        <Link href='/shorten'><button className='text-white bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold'>Try Now</button></Link>
        <Link href='/github'><button className='text-white bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold'>GitHub</button></Link>
      </div>
        </div>

        <div className="flex justify-start relative">
          <Image className="mix-blend-darken" alt="an img of vector" src={'/vector.jpg'} fill={true} />
        </div>
      </section>
    </main>
  );
}
