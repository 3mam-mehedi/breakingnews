import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Background from './components/Background'

function App() {
  return (
    <>
      <Background />

      <main className="relative container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </>
  )
}

export default App
