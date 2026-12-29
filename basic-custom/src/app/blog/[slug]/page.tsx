type BlogPostPageProps = {
	params: { slug: string } | Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
	const { slug } = await params;
	const title = decodeURIComponent(slug)
		.split("-")
		.filter(Boolean)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");

	return (
		<main className="mx-auto max-w-3xl px-6 py-12">
			<article>
				<header className="mb-8">
					<p className="mb-2 text-sm text-gray-500">Blog</p>
					<h1 className="text-4xl font-bold tracking-tight">{title}</h1>
				</header>
				<div className="prose max-w-none">
					<p>Welcome to the {title} article.</p>
				</div>
			</article>
		</main>
	);
}



// export default async function Page(props: PageProps<'/blog/[slug]'>) {
//   const { slug } = await props.params
//   return <h1>Blog post: {slug}</h1>
// }
