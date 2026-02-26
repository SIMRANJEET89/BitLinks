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
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[60vh]">
        
        {/* Left Content */}
        <div className="flex flex-col gap-4 items-center justify-center text-center px-6 py-10">
          <p className={`text-2xl md:text-3xl font-bold ${poppins.className}`}>
            The best URL Shortener in the market
          </p>

          <p className="text-sm md:text-base md:px-16">
            We are the most straightforward URL Shortener in the world. 
            Most of the url shorteners will track you or ask you to give your 
            details for login. We understand your needs and hence we have created this URL shortener.
          </p>

          <div className='flex gap-3 flex-wrap justify-center'>
            <Link href='/shorten'>
              <button className='text-white bg-purple-500 rounded-lg shadow-lg px-4 py-2 font-bold hover:bg-purple-600 transition'>
                Try Now
              </button>
            </Link>

            <Link href='/github'>
              <button className='text-white bg-purple-500 rounded-lg shadow-lg px-4 py-2 font-bold hover:bg-purple-600 transition'>
                GitHub
              </button>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-[300px] md:h-auto">
          <Image 
            className="mix-blend-darken object-contain"
            alt="vector image"
            src={'/vector.jpg'}
            fill
          />
        </div>

      </section>
    </main>
  );
}