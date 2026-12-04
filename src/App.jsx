import { useEffect, useState } from 'react'
import { Nav } from './components/Nav.jsx'
import { Canvas } from './components/Canvas.jsx'
import { InfoAlgo } from './components/InfoAlgo.jsx'
import { ALGORITHM } from './constants.js'
import confetti from 'canvas-confetti'
import './App.css'

function App() {
  const [array, setArray] = useState([10, 15, 20])
  const [arrayLength, setArrayLength] = useState(3)
  const [delay, setDelay] = useState(3)
  const [algorithm, setAlgorithm] = useState("Bubble sort")

  const [steps, setSteps] = useState([])
  const [stepIndex, setStepIndex] = useState(0)
  const [isSorting, setIsSorting] = useState(false)

  const [activeIndex, setActiveIndex] = useState([])
  const [specialIndex, setSpecialIndex] = useState(null)
  const [comparations, setComparations] = useState(0)
  const [moves, setMoves] = useState(0)

  const handleAlgorithm = (algo)=>{ setAlgorithm(algo) }

  const generateNumber = (min, max)=>{
    return Math.floor(Math.random() * (max - min) + min)
  }

  const generateArray = ()=>{
    const newArray = Array.from({ length: arrayLength }, () =>
      generateNumber(10, 100)
    )
    setArray(newArray)
  }

  const onStart = ()=>{
    if (isSorting || array.length === 0) return

    const buildSteps = ALGORITHM[algorithm] // recupera la funcion del algoritmo
    const generatedSteps = buildSteps(array) // guarda los pasos totales

    setIsSorting(true)
    setSteps(generatedSteps)
    setStepIndex(0)
    setActiveIndex([])
    setSpecialIndex(null)
    setComparations(0)
    setMoves(0)
  }

  useEffect(()=>{
    if (!isSorting) return

    const timer = setTimeout(() => {
      if (stepIndex >= steps.length) { // reseta si no hay mas pasos
        setIsSorting(false)
        setActiveIndex([])
        confetti({particleCount: 180, scalar: 1.5})
        return
      }

      const current = steps[stepIndex] // recibe el valor actual de steps
      setArray(current.arr) // actualiza el array
      setActiveIndex(current.active) // actualiza los indices activos
      setSpecialIndex(current.special ?? null) // ve si hay algun index especial (como un pivot)
      setMoves(current.moves)
      setComparations(current.comparations)
      setStepIndex((prev) => prev + 1)
    }, delay)

    return () => clearTimeout(timer)
  }, [isSorting, stepIndex, steps, delay])
  
  return (
    <>
      <Nav 
        algo={algorithm}
        handleAlgorithm={handleAlgorithm}
        delay={delay}
        setDelay={setDelay} 
        arrayLength={arrayLength}
        setArrayLength={setArrayLength} 
        generate={generateArray}  
        onStart={onStart}  
      />

      <InfoAlgo 
        algo={algorithm}
        moves={moves}
        comparations={comparations}
      />

      <Canvas 
        array={array} 
        activeIndex={activeIndex}
        specialIndex={specialIndex}
      />
    </>
  )
}

export default App
