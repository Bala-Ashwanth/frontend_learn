import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [advice, setAdvice] = useState("")
  const [count, setCount] = useState(0)

  const getAdvice = async () => {
    const response = await fetch("https://api.adviceslip.com/advice")
    const data = await response.json()
    setAdvice(data.slip.advice)
    setCount((actualCount => actualCount += 1))
     
  }

  useEffect(function () {
    getAdvice()
  }, [])

  return (
    <div>
      <h1>{advice}</h1>
      <button onClick={getAdvice}>Jus click</button>
      <Message count={count}/>
    </div>
  )
}

function Message(props) {
  return (
    <p>You have seen <strong>{props.count}</strong> advices till now</p>
  )
}

export default App
