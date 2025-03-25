import type OpenAI from 'openai'
import { dadJokeTool, getDadJoke } from './tools/dadJokes'
import { getRedditFrontPage, redditTool } from './tools/reddit'
import { generateImage, imageGenerationTool } from './tools/generateImage'

export const runTool = async (
  toolCall: OpenAI.Chat.Completions.ChatCompletionMessageToolCall,
  userMessage: string
) => {
  const input = {
    userMessage,
    toolArgs: JSON.parse(toolCall.function.arguments || '{}'),
  }

  switch (toolCall.function.name) {
    case imageGenerationTool.name:
      return await generateImage(input)

    case dadJokeTool.name:
      return await getDadJoke(input)

    case redditTool.name:
      return await getRedditFrontPage(input)

    default:
      throw new Error(`No such tool found: ${toolCall.function.name}`)
  }
}
