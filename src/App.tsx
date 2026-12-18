import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { WhatsAppProvider } from './context/WhatsAppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { OurSaffronPage } from './pages/OurSaffronPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { GiftCollectionPage } from './pages/GiftCollectionPage';
import { KashmirPage } from './pages/KashmirPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <WhatsAppProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/our-story" element={<OurStoryPage />} />
                <Route path="/our-saffron" element={<OurSaffronPage />} />
                <Route path="/saffron/:slug" element={<ProductDetailPage />} />
                <Route path="/gift-collection" element={<GiftCollectionPage />} />
                <Route path="/kashmir" element={<KashmirPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </WhatsAppProvider>
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
