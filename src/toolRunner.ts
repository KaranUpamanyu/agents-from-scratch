import type OpenAI from 'openai'
import type { DadJokeResponse } from '../types'

const getWeather = () =>
  "we're in kochi. of course it's hot today. what did you expect?"

const getDadJoke = async () => {
  const res = await fetch('https://icanhazdadjoke.com/', {
    headers: { Accept: 'application/json' },
  })
  const parsedRes = await res.json()
  return (parsedRes as DadJokeResponse).joke
}

export const runTool = async (
  toolCall: OpenAI.Chat.Completions.ChatCompletionMessageToolCall,
  userMessage: string
) => {
  const input = {
    userMessage,
    toolArgs: JSON.parse(toolCall.function.arguments || '{}'),
  }

  switch (toolCall.function.name) {
    case 'current_weather_tool':
      return getWeather()
    case 'get_dad_joke_tool':
      return await getDadJoke()
    default:
      throw new Error(`No such tool found: ${toolCall.function.name}`)
  }
}
