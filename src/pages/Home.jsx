// src/pages/Home.jsx
import GridBackground from '../components/GridBackground'
import Hero from '../sections/Hero'
import Profile from '../sections/Profile'
import Missions from '../sections/Missions'
import Systems from '../sections/Systems'
import Journey from '../sections/Journey'
import BuildLog from '../sections/BuildLog'
import Contact from '../sections/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <GridBackground />
      <Hero />
      <Profile />
      <Missions />
      <Systems />
      <Journey />
      <BuildLog />
      <Contact />
      <Footer />
    </main>
  )
}
