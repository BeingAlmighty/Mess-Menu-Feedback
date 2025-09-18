import React from 'react'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useScroll, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import Form from './Components/Form'
import MenuSelection from './Pages/MenuSelection'

const PageTransition = () => {
  const lenis = new Lenis({
    autoRaf: true,
  });

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });
  const scale = useTransform(scrollYProgress, [0.2, 1], [1, 0.8])
  const rotate = useTransform(scrollYProgress, [0.2, 1], [0, -5])
  const scale1 = useTransform(scrollYProgress, [0.2, 1], [0.8, 1])
  const rotate1 = useTransform(scrollYProgress, [0.2, 1], [5, 0])


  return (
    <div ref={ref} className='h-[200vh] bg-zinc-900'>
      <motion.div style={{ scale, rotate }} className='h-[100vh] flex justify-center items-center sticky top-0'>
        <Form />
      </motion.div>

      <motion.div style={{ scale: scale1, rotate: rotate1 }} className='z-[999] bg-amber-400 h-[100vh] flex justify-center items-center'>
    
      </motion.div>
    </div>
  )
}

export default PageTransition
