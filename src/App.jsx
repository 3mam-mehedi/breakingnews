import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Background from './components/Background'

function App() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* ব্যাকগ্রাউন্ড সবার নিচে থাকবে */}
      <Background />

      {/* রাউটার এবং হোম পেজ কোনো এক্সট্রা প্যাডিং বা কন্টেইনার ছাড়াই ফুল স্ক্রিন জুড়ে রেন্ডার হবে */}
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  )
}

export default App