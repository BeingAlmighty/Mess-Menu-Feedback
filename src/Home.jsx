import React from 'react'
import Form from './Components/Form'
import { Menu } from 'lucide-react'
import MenuSelection from './Pages/MenuSelection'
import Lenis from 'lenis'
import LiquidEther from './Background';

const Home = () => {
    const lenis = new Lenis({
        autoRaf: true,
    });
    return (
        <div>
            <div className='sticky top-0 h-[125vh]'>
                <Form />
            </div>
            <MenuSelection x_a={'40%'} x_b={'-75%'} />
        </div>
    )
}

export default Home
