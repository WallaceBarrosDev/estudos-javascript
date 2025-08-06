import readline from 'readline'

export function question(query: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  })

  return new Promise(resolve => {
    rl.question(query, (response: string) => {
      rl.close()
      resolve(response)

    })
  })
}
