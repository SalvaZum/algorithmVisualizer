export function getBubbleSteps(initialArray) {
  const arr = [...initialArray]
  const steps = []

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      steps.push({ arr: [...arr], active: [j, j + 1] })
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        steps.push({ arr: [...arr], active: [j, j + 1] })
      }
    }
  }

  steps.push({ arr: [...arr], active: [] })
  return steps
}