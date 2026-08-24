import { getCollection } from 'astro:content'

export async function getAllBlogPosts() {
  const posts = await getCollection('posts')

  return posts
    .map((post) => ({
      ...post,
      slug: post.id.replace(/\.(md|mdx)$/, ''),
    }))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
}
