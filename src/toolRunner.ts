import type OpenAI from 'openai'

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
      // pass input when needed
      return getWeather()
    default:
      throw new Error(`No such tool found: ${toolCall.function.name}`)
  }
}
