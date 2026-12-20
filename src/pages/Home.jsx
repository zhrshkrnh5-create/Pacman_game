import Bestsellers from '../components/home/Bestsellers.jsx'
import BrandValues from '../components/home/BrandValues.jsx'
import CategoryStrip from '../components/home/CategoryStrip.jsx'
import FeaturedCollection from '../components/home/FeaturedCollection.jsx'
import Hero from '../components/home/Hero.jsx'
import InstagramGrid from '../components/home/InstagramGrid.jsx'
import Newsletter from '../components/home/Newsletter.jsx'
import StoryStrip from '../components/home/StoryStrip.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <FeaturedCollection />
      <Bestsellers />
      <BrandValues />
      <StoryStrip />
      <InstagramGrid />
      <Newsletter />
    </>
  )
}
