import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Marquee from './components/Marquee'
import Hero from './sections/Hero'
import Products from './sections/Products'
import WhyUs from './sections/WhyUs'
import Story from './sections/Story'
import Gallery from './sections/Gallery'
import Reviews from './sections/Reviews'
import CallToAction from './sections/CallToAction'
import Footer from './sections/Footer'
import CartProvider from './context/CartProvider'
import CartDrawer from './components/cart/CartDrawer'
import CheckoutModal from './components/cart/CheckoutModal'
import CartToast from './components/cart/CartToast'
import MobileCartBar from './components/cart/MobileCartBar'

export default function App() {
  return (
    // reducedMotion="user" disables transform animations for visitors who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <CartProvider>
      <a
        href="#cheesecakes"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-cocoa focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to cheesecakes
      </a>
      <Navbar />
      <div className="overflow-x-clip">
        <main>
          <Hero />
          <Marquee />
          <Products />
          <WhyUs />
          <Story />
          <Gallery />
          <Reviews />
          <CallToAction />
        </main>
        <Footer />
      </div>
      <CartDrawer />
      <CheckoutModal />
      <CartToast />
      <MobileCartBar />
      </CartProvider>
    </MotionConfig>
  )
}
