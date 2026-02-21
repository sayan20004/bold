import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Mission from './components/Mission'
import Quote from './components/Quote'
import PersonalityTypes from './components/PersonalityTypes'
import Characteristics from './components/Characteristics'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Mission />
                <Quote />
                <PersonalityTypes />
                <Characteristics />
                <Testimonials />
                <CTA />
            </main>
            <Footer />
        </>
    )
}

export default App
