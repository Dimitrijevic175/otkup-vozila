import { Route, Routes } from 'react-router-dom'

import { routes } from '@/config/routes'
import { LegalScreen } from '@/screen/LegalScreen'
import { MainScreen } from '@/screen/MainScreen'
import { NotFoundScreen } from '@/screen/NotFoundScreen'

export default function App() {
  return (
    <Routes>
      <Route path={routes.home} element={<MainScreen />} />
      <Route path={routes.legal} element={<LegalScreen />} />
      <Route path="*" element={<NotFoundScreen />} />
    </Routes>
  )
}
