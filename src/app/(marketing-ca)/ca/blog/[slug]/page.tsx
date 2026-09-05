import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogPostTemplate } from '@/components/marketing/templates/BlogPostTemplate'
import { BLOG_POSTS, getPostBySlug } from '@/content/blog'
import { buildMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug.ca }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug('ca', slug)
  if (!post) return {}
  return buildMetadata({
    lang: 'ca',
    paths: { es: `/blog/${post.slug.es}`, ca: `/ca/blog/${post.slug.ca}` },
    title: `${post.title.ca} | RY Forest`,
    description: post.metaDescription.ca,
  })
}

export default async function BlogPostPageCa({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug('ca', slug)
  if (!post) notFound()
  return <BlogPostTemplate lang="ca" post={post} />
}
