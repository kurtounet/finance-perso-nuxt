export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = ev => {
      const res = ev.target?.result
      if (typeof res === 'string') {
        resolve(res)
      } else {
        reject(new Error('Lecture du fichier echouee'))
      }
    }
    reader.onerror = () => reject(new Error('Impossible de lire le fichier'))
    reader.readAsText(file)
  })
}
