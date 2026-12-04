export const Nav = ({ algorithm, handleAlgorithm, delay, setDelay, arrayLength, setArrayLength, generate, onStart })=>{
    const getClases = (name)=>{
        return `border border-yellow-400 hover:bg-yellow-200 p-3 ${algorithm === name ? 'bg-yellow-400' : 'bg-transparent'}`
    }

    return(
    <>
        <nav className="bg-gray-400 p-4 w-full flex flex-col gap-4 items-center">
            <div>
                <button onClick={()=>{handleAlgorithm("selection")}} className={getClases('selection')}>Selection Sort</button>
                <button onClick={()=>{handleAlgorithm("bubble")}} className={getClases('bubble')}>Bubble Sort</button>
                <button onClick={()=>{handleAlgorithm("quicksort")}} className={getClases('quicksort')}>Quicksort</button>
            </div>
            <div className="flex flex-col">
                <label htmlFor="arrayLength">Array Length: {arrayLength}</label>
                <input onChange={(e)=>{setArrayLength(e.target.valueAsNumber)}} type="range" name="arrayLength" id="arrayLength" min={3} max={100} defaultValue={10} />
                
                <label htmlFor="delay">Delay: {delay} ms</label>
                <input onChange={(e)=>{setDelay(e.target.valueAsNumber)}} type="range" name="delay" id="delay" min={3} max={500} defaultValue={15} />
            </div>

            <div>
                <button onClick={generate} className="border border-blue-600 hover:bg-blue-500 p-3">Generate</button>
                <button onClick={onStart} className="border border-blue-600 hover:bg-blue-500 p-3">Start</button>
            </div>
        </nav>
    </>
    )
}
