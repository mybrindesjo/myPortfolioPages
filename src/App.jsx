import { HashRouter, Routes, Route } from 'react-router-dom'
import { SettingsProvider } from './context/SettingsContext.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import Contact from './pages/Contact.jsx'
import Stalltid from './pages/Stalltid.jsx'
import TodoApp from './pages/TodoApp.jsx'
import FirstPortfolio from './pages/FirstPortfolio.jsx'
import BuildBoard from './pages/BuildBoard.jsx'

// HashRouter (#/about) fungerar på GitHub Pages utan extra serverinställningar.
export default function App() {
  return (
    <SettingsProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects/stalltid" element={<Stalltid />} />
            <Route path="/projects/todoapp" element={<TodoApp />} />
            <Route path="/projects/firstportfolio" element={<FirstPortfolio />} />
            <Route path="/projects/buildboard" element={<BuildBoard />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </HashRouter>
    </SettingsProvider>
  )
}
