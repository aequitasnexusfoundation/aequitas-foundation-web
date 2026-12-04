import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { reader } from '@/lib/reader';

interface DynamicPageProps {
  params: Promise<{ slug: string }>;
}

const SLUG_PATTERN = /^[a-z0-9-]+$/;

export async function generateStaticParams() {
  const slugs = await reader.collections.pages.list();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DynamicPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!SLUG_PATTERN.test(slug)) {
    return {};
  }
  const page = await reader.collections.pages.read(slug);
  if (!page) {
    return {};
  }
  return {
    title: page.title,
    description: page.subheadline || undefined,
  };
}

export default async function DynamicCmsPage({ params }: DynamicPageProps) {
  const { slug } = await params;
  if (!SLUG_PATTERN.test(slug)) {
    notFound();
  }

  const page = await reader.collections.pages.read(slug);
  if (!page) {
    notFound();
  }

  const bodyContent = await page.body();

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="border-b border-slate-200 pb-8">
        <h1 className="font-serif text-4xl font-semibold text-slate-900">
          {page.headline || page.title}
        </h1>
        {page.subheadline && (
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            {page.subheadline}
          </p>
        )}
      </header>
      <div className="prose prose-slate mt-8 max-w-none prose-headings:font-serif prose-a:text-teal-700">
        <MDXRemote source={bodyContent} />
      </div>
    </article>
  );
}
