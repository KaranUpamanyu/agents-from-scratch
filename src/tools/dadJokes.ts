import { z } from 'zod'
import type { DadJokeResponse, ToolFn } from '../../types'

export const dadJokeTool = {
  name: 'get_dad_joke_tool',
  description: 'returns a single dad joke using the icanhazdadjoke.com API',
  parameters: z.object({}),
}

type Args = z.infer<typeof dadJokeTool.parameters>

export const getDadJoke: ToolFn<Args, string> = async () => {
  const res = await fetch('https://icanhazdadjoke.com/', {
    headers: { Accept: 'application/json' },
  })
  const parsedRes = await res.json()
  return (parsedRes as DadJokeResponse).joke
}
