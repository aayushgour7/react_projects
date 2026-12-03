import { useState } from 'react'

function App() {
  const [color, setColor] = useState('olive')

  return (
   <div className="w-full h-screen flex items-center justify-center" style={{ backgroundColor: color }}>
     <div className="fixed flex flex-wrap justify-center gap-4 bottom-10 inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-3 shadow-lg p-4 rounded-lg bg-white">
        <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => setColor('red')}>Red</button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setColor('blue')}>Blue</button>
        <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={() => setColor('green')}>Green</button>
        <button className="bg-yellow-500 text-white px-4 py-2 rounded" onClick={() => setColor('yellow')}>Yellow</button>
        <button className="bg-purple-500 text-white px-4 py-2 rounded" onClick={() => setColor('purple')}>Purple</button>
        <button className="bg-pink-500 text-white px-4 py-2 rounded" onClick={() => setColor('pink')}>Pink</button>
        </div>
     </div>
   </div>
  )
}

export default App
