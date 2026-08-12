import { HashRouter, Routes, Route } from 'react-router-dom'
import { ResumeProvider } from './context/ResumeContext'
import { HomePage } from './pages/HomePage'
import { BuilderPage } from './pages/BuilderPage'
import { TemplatesPage } from './pages/TemplatesPage'
import { TipsPage } from './pages/TipsPage'
import { FAQPage } from './pages/FAQPage'
import { PrivacyPage, TermsPage, NotFoundPage } from './pages/StaticPages'
import { ContactPage } from './pages/ContactPage'
import { AboutPage } from './pages/AboutPage'
import { ToastContainer } from './components/ui/ToastContainer'

function App() {
  return (
    <ResumeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </HashRouter>
      <ToastContainer />
    </ResumeProvider>
  )
}

export default App
