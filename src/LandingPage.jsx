import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import './Components/Header.jsx'
import Header from './Components/Header.jsx'
import Front from './Components/Front.jsx'
import MyStory from './Components/MyStory.jsx'
import Glimpse from './Components/Glimpse.jsx'
import Blogs from './Components/Blogs.jsx'
import Conf from './Components/Conf.jsx'
import Impact from './Components/Impact.jsx'
import Collab from './Components/Collab.jsx'
import Footer from './Components/Footer.jsx'

function LandingPage() {
    const [count, setCount] = useState(0)

    return (
        <>
            <Header />
            <Front />
            <MyStory />
            <Glimpse />
            <Blogs />
            <Conf />
            <Impact />
            <Collab />
            <Footer />
        </>
    )
}

export default LandingPage
