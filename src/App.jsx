import { useState } from 'react'
import RequestPanel from './features/request/RequestPanel';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="min-h-screen bg-gray-950 text-white">
        <RequestPanel />
      </div>
    </>
  )
}

export default App
