import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogPostTemplate } from '@/components/marketing/templates/BlogPostTemplate'
import { BLOG_POSTS, getPostBySlug } from '@/content/blog'
import { buildMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug.es }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug('es', slug)
  if (!post) return {}
  return buildMetadata({
    lang: 'es',
    paths: { es: `/blog/${post.slug.es}`, ca: `/ca/blog/${post.slug.ca}` },
    title: `${post.title.es} | RY Forest`,
    description: post.metaDescription.es,
  })
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug('es', slug)
  if (!post) notFound()
  return <BlogPostTemplate lang="es" post={post} />
}
