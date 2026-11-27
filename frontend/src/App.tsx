import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ScannerPage from './pages/ScannerPage'
import HistoryPage from './pages/HistoryPage'
import VerificationPage from './pages/VerificationPage'
import AboutPage from './pages/AboutPage'

const P = ({ children }: { children: React.ReactNode }) => (
  <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>{children}</motion.main>
)
export default function App() {
  const loc = useLocation()
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={loc} key={loc.pathname}>
          <Route path="/" element={<P><Home /></P>} />
          <Route path="/scanner" element={<P><ScannerPage /></P>} />
          <Route path="/history" element={<P><HistoryPage /></P>} />
          <Route path="/verification" element={<P><VerificationPage /></P>} />
          <Route path="/about" element={<P><AboutPage /></P>} />
          <Route path="*" element={<P><Home /></P>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  )
}
