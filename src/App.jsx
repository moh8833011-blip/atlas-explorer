import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import DestinationDetail from './pages/DestinationDetail.jsx'
import Trip from './pages/Trip.jsx'
import PlanTrip from './pages/PlanTrip.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/destinations/:slug" element={<DestinationDetail />} />
        <Route path="/trip" element={<Trip />} />
        <Route path="/plan" element={<PlanTrip />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
