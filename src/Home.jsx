import React from 'react'
import Form from './Components/Form'
import { Menu } from 'lucide-react'
import MenuSelection from './Pages/MenuSelection'
import Lenis from 'lenis'
import LiquidEther from './Background';
import { AuroraHero } from './LandingPage'

const Home = () => {
    const lenis = new Lenis({
        autoRaf: true,
    });
    return (
        <div>
            <AuroraHero />
            <div className=''>
                <Form />
            </div>
            <MenuSelection x_a={'40%'} x_b={'-75%'} />
        </div>
    )
}

export default Home
