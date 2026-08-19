export interface Instruction {
  id?: string // Optional because the server generates it automatically on POST
  title: string
  command: string
  explanation: string
  where?: string
  link?: string
}
