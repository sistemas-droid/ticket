import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './page/homepage'
import EventsPage from './page/eventspage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
      </Routes>
    </BrowserRouter>
  )
}