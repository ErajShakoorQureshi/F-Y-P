import React from 'react'
import Hero from './Screens/Hero'
import Features from './Screens/Features'
import Terminal from './Screens/Terminal'
import ImageEditor from './Screens/ImageEditor'
import Technology from './Screens/Technology'
import TeamSection from './Screens/TeamSection'
import SupportingUNSDGs from './Screens/SupportingUNSDGs'
import GetInTouch from './Screens/GetInTouch'
import Navbar from '../Components/Navbar'

const LandingPage = () => {
  return (
    <>
      <Navbar />

      <section style={{marginTop : 40}} id="home">
        <Hero />
      </section>

      <section style={{marginTop : 5}} id="about">
        <Features />
      </section>

      <section style={{marginTop : 5}} id="problem">
        <Terminal />
      </section>

      <section style={{marginTop : 5}} id="solution">
        <ImageEditor />
      </section>

      <section style={{marginTop : 5}} id="technology">
        <Technology />
      </section>

      <section style={{marginTop : 5}} id="team">
        <TeamSection />
      </section>

      <section style={{marginTop : 5}} id="sdg">
        <SupportingUNSDGs />
      </section>

      <section style={{marginTop : 5}} id="contact">
        <GetInTouch />
      </section>
    </>
  )
}

export default LandingPage
