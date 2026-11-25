import { Navigate, Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout'
import Agenda from './pages/Agenda'
import Desempenho from './pages/Desempenho'
import Horarios from './pages/Horarios'
import Inicio from './pages/Inicio'
import Materiais from './pages/Materiais'
import Perfil from './pages/Perfil'
import PwaPrompt from './components/PwaPrompt'

export default function App() {
  return (
    <>
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Inicio />} />
        <Route path="horarios" element={<Horarios />} />
        <Route path="agenda" element={<Agenda />} />
        <Route path="desempenho" element={<Desempenho />} />
        <Route path="materiais" element={<Materiais />} />
        <Route path="perfil" element={<Perfil />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <PwaPrompt />
    </>
  )
}