export const Nav = ({ algo, handleAlgorithm, delay, setDelay, arrayLength, setArrayLength, generate, onStart })=>{
    const getClases = (name)=>{
        return `border border-yellow-400 hover:bg-yellow-200 w-full p-3 ${algo === name ? 'bg-yellow-400 text-white font-bold' : 'bg-transparent'}`
    }
 
    return(
    <>
        <nav className="p-4 w-full flex flex-col md:grid md:grid-cols-3 gap-4 items-center">
            <div>
                <button onClick={()=>{handleAlgorithm("Selection sort")}} className={getClases('Selection sort')}>Selection Sort <span className="text-xs">O(n<sup>2</sup>)</span></button>
                <button onClick={()=>{handleAlgorithm("Bubble sort")}} className={getClases('Bubble sort')}>Bubble Sort <span className="text-xs">O(n<sup>2</sup>)</span></button>
                <button onClick={()=>{handleAlgorithm("Insertion sort")}} className={getClases('Insertion sort')}>Insertion Sort <span className="text-xs">O(n<sup>2</sup>)</span></button>
            </div>
            
            <div className="flex flex-col">
                <div className="p-3 text-center bg-slate-200 border border-slate-400">
                    <label htmlFor="arrayLength" className="tracking-widest justify-between flex items-center">Array Length: <span className="bg-blue-950 text-white text-sm font-bold px-2 py-1 rounded-lg">{arrayLength}</span></label>
                    <input 
                        onChange={(e)=>{setArrayLength(e.target.valueAsNumber)}} 
                        type="range" 
                        name="arrayLength" 
                        id="arrayLength" 
                        min={15} 
                        max={100} 
                        defaultValue={15} 
                    />
                </div>
                
                <div className="p-3 text-center bg-slate-200 border border-slate-400">
                    <label htmlFor="delay" className="tracking-widest justify-between flex items-center">Delay: <span className="bg-blue-950 text-white text-sm font-bold px-2 py-1 rounded-lg">{delay} ms</span></label>
                    <input 
                        onChange={(e)=>{setDelay(e.target.valueAsNumber)}} 
                        type="range" 
                        name="delay" 
                        id="delay" 
                        min={3} 
                        max={500} 
                        defaultValue={15} 
                    />
                </div>
            </div>

            <div className="flex flex-col">
                <button onClick={generate} className="bg-blue-600 hover:bg-blue-800 text-white font-bold p-3">Generate</button>
                <button onClick={onStart} className="border border-blue-600 hover:bg-blue-400 p-3">Start</button>
            </div>
        </nav>
    </>
    )
}
