export const getSelectionSteps = (initialArray)=>{
    const arr = [...initialArray]
    const steps = []
    let moves = 0 
    let comparations = 0 

    for (let i = 0; i < initialArray.length; i++){
        let lowest = i;
        for (let j = i + 1; j < initialArray.length; j++){
            comparations++
            steps.push({ arr: [...arr], active: [j, j + 1], moves, comparations, special: lowest })
            if (arr[lowest] > arr[j]){
                lowest = j
                steps.push({ arr: [...arr], active: [j, j + 1], moves, comparations, special: lowest })
            }
        }

        if(i !== lowest){
            moves++
            [arr[i], arr[lowest]] = [arr[lowest], arr[i]]
            steps.push({ arr: [...arr], active: [i], moves, comparations, special: lowest })
        }
    }
    steps.push({ arr: [...arr], active: [], moves, comparations, })
    return steps
}