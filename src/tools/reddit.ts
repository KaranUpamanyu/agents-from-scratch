import { z } from 'zod'
import type { ToolFn } from '../../types'

export const redditTool = {
  name: 'get_reddit_front_page',
  description: 'returns content from the front page of reddit',
  parameters: z.object({}),
}

type Args = z.infer<typeof redditTool.parameters>

export const getRedditFrontPage: ToolFn<Args, string> = async () => {
  const { data }: any = await fetch('https://www.reddit.com/.json').then(
    (res) => res.json()
  )

  const relevantInfo = data.children.map((child: any) => ({
    title: child.data.title,
    link: child.data.link,
    subreddit: child.data.subreddit,
    author: child.data.author,
    upvotes: child.data.ups,
  }))

  return JSON.stringify(relevantInfo, null, 2)
}
