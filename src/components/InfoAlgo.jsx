import { INFO_ALGORITH } from "../helpers&Constants.js"

export const InfoAlgo = ({ algo, moves, comparations })=>{
    const info = INFO_ALGORITH[algo]

    return(
        <div className="p-5 bg-slate-200 text-blue-950">
            <h1 className="text-2xl mb-2">Algoritmo: <span className="font-bold">{algo}</span></h1>
            <p><span className="underline">Modo de trabajo:</span> {info}</p>
            <div className="mt-3 flex justify-center">
                <p className="border border-slate-500 p-4">Movimientos: <span className="bg-blue-950 text-white font-bold rounded-lg px-4 py-0.5">{moves}</span></p>
                <p className="border border-slate-500 p-4">Comparaciones: <span className="bg-blue-950 text-white font-bold rounded-lg px-4 py-0.5">{comparations}</span></p>
            </div>
        </div>
    )
}