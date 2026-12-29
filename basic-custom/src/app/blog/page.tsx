import Link from "next/link";

const posts = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js",
    excerpt:
      "Learn the fundamentals of Next.js and build your first modern web application.",
    date: "July 12, 2025",
    category: "Development",
  },
  {
    slug: "building-better-user-experiences",
    title: "Building Better User Experiences",
    excerpt:
      "Practical tips for creating websites that are accessible, fast, and enjoyable.",
    date: "June 28, 2025",
    category: "Design",
  },
  {
    slug: "modern-css-layouts",
    title: "Modern CSS Layouts",
    excerpt:
      "Explore Flexbox, Grid, and responsive techniques for creating flexible layouts.",
    date: "June 10, 2025",
    category: "CSS",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Our Blog
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Ideas, stories, and insights
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Explore articles about web development, design, and technology.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between gap-4 text-sm">
                <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700">
                  {post.category}
                </span>
                <time className="text-slate-500">{post.date}</time>
              </div>

              <h2 className="text-2xl font-bold text-slate-900">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-blue-600"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 leading-7 text-slate-600">{post.excerpt}</p>

              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center font-semibold text-blue-600 hover:text-blue-800"
              >
                Read article <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
