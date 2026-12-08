import { useState } from 'react'
import { Nav } from './components/Nav.jsx'
import { Canvas } from './components/Canvas.jsx'
import { InfoAlgo } from './components/InfoAlgo.jsx'
import { useArrayGenerator }  from './hooks/getArrayGenerator.jsx'
import { useSortingAlgorithm } from './hooks/getSortingAlgorithm.jsx'
import './App.css'

function App() {
  const [algorithm, setAlgorithm] = useState("Bubble sort")
  // custom hooks
  const { array, handleArray, arrayLength, handleArrayLength, generateArray } = useArrayGenerator()
  const { delay, handleDelay, onStart, moves, comparations, specialIndex, activeIndex } = useSortingAlgorithm({ algorithm, array, handleArray })
  // handle algorithm change
  const handleAlgorithm = (algo)=>{ setAlgorithm(algo) }
  
  return (
    <>
      <Nav 
        algo={algorithm}
        handleAlgorithm={handleAlgorithm}
        delay={delay}
        setDelay={handleDelay} 
        arrayLength={arrayLength}
        setArrayLength={handleArrayLength} 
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
