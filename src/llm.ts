import { zodFunction } from 'openai/helpers/zod'
import type { AIMessage } from '../types'
import { openai } from './ai'

export const runLLM = async (messages: AIMessage[], tools: any[]) => {
  const formattedTools = tools.map(zodFunction)
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0.1,
    messages,
    tools: formattedTools,
  })

  return response.choices[0].message
}
