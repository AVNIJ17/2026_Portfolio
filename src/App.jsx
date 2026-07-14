import { Routes, Route } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import Home from '@/pages/Home'
import ProjectDetail from '@/pages/ProjectDetail'
import CaseStudy from '@/pages/CaseStudy'
import NotFound from '@/pages/NotFound'
import PageLoader from '@/components/ui/PageLoader'
import { useLenis } from '@/hooks/useLenis'

function App() {
  useLenis()

  return (
    <>
      <PageLoader />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="/case-study/ai-grocery-app" element={<CaseStudy />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
