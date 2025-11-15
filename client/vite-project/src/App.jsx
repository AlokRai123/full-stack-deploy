import { useState , useEffect} from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState(0)

  useEffect(() =>{
    fetch('http://localhost:3000/api/message')
    .then(res => res.json())
    .then(data => setMessage(data.message))
  })
  return (
   <>
    <div>
      <h1>this is for fullstack</h1>
      <h2>Data : {message}</h2>
      <p>Complete frontend to backend is done.</p>
    </div>
   </>
  )
}
export default App
