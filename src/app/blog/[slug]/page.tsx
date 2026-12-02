import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { BLOG_ARTICLES } from '@/data/blogArticles';
import BlogArticleClient from './BlogArticleClient';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === resolvedParams.slug);
  if (!article) return { title: 'Article Not Found | Apex & Core' };

  return {
    title: `${article.title} | Apex & Core Intelligence Journal`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.featuredImage],
    },
  };
}

export default async function BlogArticleDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === resolvedParams.slug);

  if (!article) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0D0F12] text-white p-12">Loading article...</div>}>
      <BlogArticleClient article={article} />
    </Suspense>
  );
}
