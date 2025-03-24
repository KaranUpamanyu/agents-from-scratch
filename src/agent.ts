import { z } from 'zod'
import { runLLM } from './llm'
import { addMessages, getMessages } from './memory'
import { showLoader } from './ui'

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
  console.log('\n')
  console.log('content- ', response.content)
  console.log('tools- ', response.tool_calls)
  console.log('\n')
  await addMessages([response])

  const messages = await getMessages()
  loader.stop()
  return messages
}
