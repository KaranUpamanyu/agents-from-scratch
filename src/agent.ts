import { z } from 'zod'
import { runLLM } from './llm'
import { addMessages, getMessages, saveToolResponse } from './memory'
import { logMessage, showLoader } from './ui'
import { runTool } from './toolRunner'
import { dadJokeTool } from './tools/dadJokes'
import { redditTool } from './tools/reddit'

const weatherTool = {
  name: 'current_weather_tool',
  description: 'returns the current weather as a string',
  parameters: z.object({}),
}

const tools: any[] = [weatherTool, dadJokeTool, redditTool]

export const runAgent = async ({ userMessage }: { userMessage: string }) => {
  const loader = showLoader('thinking...')
  await addMessages([{ role: 'user', content: userMessage }])

  while (true) {
    const history = await getMessages()
    const response = await runLLM(history, tools)
    await addMessages([response])

    if (response.content) {
      loader.stop()
      logMessage(response)
      return getMessages()
    }
    if (response.tool_calls) {
      const toolCall = response.tool_calls[0]
      loader.update('executing tool: ' + toolCall.function.name)
      const toolResponse = await runTool(toolCall, userMessage)
      await saveToolResponse(toolCall.id, toolResponse)
      loader.update('done: ' + toolCall.function.name)
    }
  }
}
