// src/pages/Home.jsx
import OrbitalBackground from '../components/OrbitalBackground'
import Hero      from '../sections/Hero'
import Missions  from '../sections/Missions'
import Systems   from '../sections/Systems'
import Profile   from '../sections/Profile'
import Journey   from '../sections/Journey'
import BuildLog  from '../sections/BuildLog'
import Contact   from '../sections/Contact'
import Footer    from '../components/Footer'

export default function Home() {
  return (
    <main id="main-content">
      <OrbitalBackground />
      <Hero />
      <Missions />
      <Systems />
      <Profile />
      <Journey />
      <BuildLog />
      <Contact />
      <Footer />
    </main>
  )
}
