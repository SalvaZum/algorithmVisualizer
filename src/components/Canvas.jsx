
export const Canvas = ({ array, activeIndex = [] })=>{
    return( 
        <section id="canvasArray" className="flex items-end w-full gap-1 px-5 py-2 border border-black h-100">
            {array.map((value, index) =>{
                const isActive = activeIndex.includes(index)

                return (
                    <div
                        key={index}
                        className={`flex-1 rounded-t ${isActive ? 'bg-red-800' : 'bg-red-400'}`}
                        style={{ height: `${value}%` }}
                    />
                )
            })}
        </section>
    )
}