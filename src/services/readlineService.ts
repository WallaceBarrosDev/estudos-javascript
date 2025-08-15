import readline from 'readline'

const nrl = () => readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

export function question(query: string): Promise<string> {
  const rl = nrl()

  return new Promise(resolve => {
    rl.question(query, (response: string) => {
      rl.close()
      resolve(response)
    })
  })
}

export function questionNumber(query: string): Promise<number> {
  const rl = nrl()

  return new Promise(resolve => {
    rl.question(query, (response: string) => {
      rl.close()
      resolve(parseFloat(response))
    })
  })
}
