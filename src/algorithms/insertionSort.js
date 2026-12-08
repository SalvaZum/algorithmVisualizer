export const getInsertionSteps = (initialArray) => {
  const arr = [...initialArray]
  const steps = []
  let moves = 0
  let comparations = 0

  for (let i = 1; i < arr.length; i++) {
    const el = arr[i]
    let j

    for (j = i - 1; j >= 0; j--) {
      comparations++
      steps.push({ arr: [...arr], active: [j, j + 1], moves, comparations })

      if (arr[j] > el) {
        arr[j + 1] = arr[j]
        moves++
        steps.push({ arr: [...arr], active: [j, j + 1], moves, comparations })
      } else {
        break
      }
    }

    arr[j + 1] = el
    moves++
    steps.push({ arr: [...arr], active: [j + 1], moves, comparations })
  }

  steps.push({ arr: [...arr], active: [], moves, comparations })
  return steps
}