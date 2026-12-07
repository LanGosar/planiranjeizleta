import { Route, Routes } from 'react-router'
import Layout from './layouts/Layout.jsx'
import Domov from './pages/Domov.jsx'
import Destinacije from './pages/Destinacije.jsx'
import PodrobnostiDestinacije from './pages/PodrobnostiDestinacije.jsx'
import Nacrtovanje from './pages/Nacrtovanje.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Domov />} />
        <Route path="destinacije" element={<Destinacije />} />
        <Route path="destinacije/:id" element={<PodrobnostiDestinacije />} />
        <Route path="nacrtovanje" element={<Nacrtovanje />} />
      </Route>
    </Routes>
  )
}
