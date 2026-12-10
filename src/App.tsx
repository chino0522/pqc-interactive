import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { ChapterPage } from './pages/ChapterPage'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="chapters/:slug" element={<ChapterPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
