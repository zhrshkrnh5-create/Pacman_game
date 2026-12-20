import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import About from './pages/About.jsx'
import Account from './pages/Account.jsx'
import Checkout from './pages/Checkout.jsx'
import Collections from './pages/Collections.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import InfoPage from './pages/InfoPage.jsx'
import NotFound from './pages/NotFound.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Shop from './pages/Shop.jsx'
import Wishlist from './pages/Wishlist.jsx'

function CollectionRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/shop?collection=${slug}`} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route
          path="/kitchen-essentials"
          element={
            <Shop
              lockedCategory="kitchen-accessories"
              eyebrow="لوازم تکمیلی آشپزخانه"
              title="جزئیات کوچکی که آشپزخانه را کامل می‌کنند"
              description="دستکش‌های لایه‌دوزی، کیسه‌های نان کتان، دستگیره‌های قابلمه و چوب زیتون تراش‌دستی — همان لمس‌های نهایی که آشپزی هر روز را اندیشیده‌شده می‌کند."
            />
          }
        />
        <Route path="/collections" element={<Collections />} />
        <Route path="/collections/:slug" element={<CollectionRedirect />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/info/:slug" element={<InfoPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
