import { motion } from 'framer-motion'
import pic1 from '../assets/pic 1.png'
import pic2 from '../assets/pic 2.png'
import pic3 from '../assets/pic 3.png'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
  },
})

const imageVariant = (delay = 0) => ({
  hidden: { opacity: 0, y: 60, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
  },
})

export default function Hero() {
  return (
    <section className="w-full bg-white flex flex-col items-center overflow-hidden">

      {/* Text + buttons */}
      <motion.div
        className="flex flex-col items-center text-center pt-12 sm:pt-16 md:pt-24 pb-8 md:pb-12 px-6"
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={fadeUp(0)}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-black mb-3 md:mb-5 tracking-wide"
        >
          Your body deserves comfort
        </motion.p>

        <motion.h1
          variants={fadeUp(0.15)}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-7 md:mb-10 leading-tight"
        >
          Get the best for yourself
        </motion.h1>

        <motion.div
          variants={fadeUp(0.3)}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto"
        >
          <a
            href="#"
            className="w-full sm:w-auto bg-black text-white text-base font-medium px-12 sm:px-20 py-4 border border-black hover:bg-white hover:text-black transition-colors duration-300 text-center"
          >
            Shop Now
          </a>
          <a
            href="#"
            className="w-full sm:w-auto border border-black text-black text-base font-medium px-12 sm:px-20 py-4 hover:bg-black hover:text-white transition-colors duration-300 text-center"
          >
            Learn more
          </a>
        </motion.div>
      </motion.div>

      {/* Three images */}
      <motion.div
        className="w-full flex flex-col sm:flex-row items-end justify-center gap-4 sm:gap-6 px-6 sm:px-16 md:px-32 lg:px-64"
        initial="hidden"
        animate="show"
      >
        {/* Left image — hidden on mobile, shown from sm up */}
        <motion.div
          variants={imageVariant(0.2)}
          className="hidden sm:block flex-1 bg-gray-100 overflow-hidden group"
        >
          <img
            src={pic1}
            alt="Model 1"
            className="w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>

        {/* Center image — always visible */}
        <motion.div
          variants={imageVariant(0.4)}
          className="w-full sm:flex-1 bg-gray-100 overflow-hidden group"
        >
          <img
            src={pic2}
            alt="Model 2"
            className="w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>

        {/* Right image — hidden on mobile, shown from sm up */}
        <motion.div
          variants={imageVariant(0.6)}
          className="hidden sm:block flex-1 bg-gray-100 overflow-hidden group"
        >
          <img
            src={pic3}
            alt="Model 3"
            className="w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>
      </motion.div>

    </section>
  )
}
