import { z } from 'zod'
import { runLLM } from './llm'
import { addMessages, getMessages, saveToolResponse } from './memory'
import { logMessage, showLoader } from './ui'
import { runTool } from './toolRunner'

const weatherTool = {
  name: 'current_weather_tool',
  description: 'returns the current weather as a string',
  parameters: z.object({}),
}

const tools: any[] = [weatherTool]

export const runAgent = async ({ userMessage }: { userMessage: string }) => {
  const loader = showLoader('thinking...')
  await addMessages([{ role: 'user', content: userMessage }])
  const history = await getMessages()
  const response = await runLLM(history, tools)
  // console.log('\n')
  // console.log('content- ', response.content)
  // console.log('tools- ', response.tool_calls)
  // console.log('\n')
  await addMessages([response])

  if (response.tool_calls) {
    const toolCall = response.tool_calls[0]

    loader.update('executing tool: ' + toolCall.function.name)
    const toolResponse = await runTool(toolCall, userMessage)
    saveToolResponse(toolCall.id, toolResponse)
    loader.update('done: ' + toolCall.function.name)
  }

  logMessage(response)
  const messages = await getMessages()
  loader.stop()
  return messages
}
