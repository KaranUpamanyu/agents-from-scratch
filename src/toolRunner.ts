import type OpenAI from 'openai'
import { getDadJoke } from './tools/dadJokes'
import { getRedditFrontPage } from './tools/reddit'

const getWeather = () =>
  "we're in kochi. of course it's hot today. what did you expect?"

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
      return await getDadJoke(input)
    case 'get_reddit_front_page':
      return await getRedditFrontPage(input)
    default:
      throw new Error(`No such tool found: ${toolCall.function.name}`)
  }
}
