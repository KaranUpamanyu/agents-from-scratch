import { z } from 'zod'
import type { ToolFn } from '../../types'
import { openai } from '../ai'

export const imageGenerationTool = {
  name: 'generate_image',
  description: 'Generate images using dall-e-3',
  parameters: z.object({
    prompt: z
      .string()
      .describe(
        `The prompt used to generate the image. Make sure to consider the user's original message when making the prompt. If you are unsure, ask the user to provide more details.`
      ),
  }),
}

type Args = z.infer<typeof imageGenerationTool.parameters>

export const generateImage: ToolFn<Args, string> = async ({
  toolArgs,
  userMessage,
}) => {
  const res = await openai.images.generate({
    model: 'dall-e-3',
    prompt: `${toolArgs.prompt}. The user's original message is: ${userMessage}`,
    n: 1,
    size: '1024x1024',
  })

  return res.data[0].url!
}
