import { useState, useCallback } from "react"
import { generateNumber } from "../helpers&Constants.js"

export function useArrayGenerator(){
  const [array, setArray] = useState([])
  const [arrayLength, setArrayLength] = useState(15)

  const handleArray = (array)=>{ setArray(array) }
  const handleArrayLength = (arrayLength)=>{ setArrayLength(arrayLength) }

  const generateArray = useCallback(()=>{
    const newArray = Array.from({ length: arrayLength }, () =>
      generateNumber(10, 100)
    )
    setArray(newArray)
  }, [arrayLength])

  return { array, handleArray, arrayLength, handleArrayLength, generateArray, }
}