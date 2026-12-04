export const getSelectionSteps = (initialArray)=>{
    const arr = [...initialArray]
    const steps = []

    for (let i = 0; i < initialArray.length; i++){
        let lowest = i;
        for (let j = i + 1; j < initialArray.length; j++){
            steps.push({ arr: [...arr], active: [j, j + 1], special: lowest })
            if (arr[lowest] > arr[j]){
                lowest = j
                steps.push({ arr: [...arr], active: [j, j + 1], special: lowest })
            }
        }

        if(i !== lowest){
            [arr[i], arr[lowest]] = [arr[lowest], arr[i]]
            steps.push({ arr: [...arr], active: [i], special: lowest })
        }
    }
    steps.push({ arr: [...arr], active: [] })
    return steps
}