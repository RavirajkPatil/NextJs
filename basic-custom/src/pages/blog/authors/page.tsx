import { useRouter } from 'next/router';

type Author = {
	name: string;
	role: string;
	bio: string;
	email: string;
	avatar?: string;
};

type Blog = {
	title: string;
	author: Author;
};

// Replace these example entries with blog and author data from your CMS/API.
const blogs: Record<string, Blog> = {
	'getting-started-with-nextjs': {
		title: 'Getting Started with Next.js',
		author: {
			name: 'Alex Morgan',
			role: 'Web Developer',
			bio: 'Alex writes about building fast, accessible web experiences with React and Next.js.',
			email: 'alex@example.com',
		},
	},
	'designing-for-the-web': {
		title: 'Designing for the Web',
		author: {
			name: 'Jamie Lee',
			role: 'Product Designer',
			bio: 'Jamie shares practical ideas for creating thoughtful, user-friendly digital products.',
			email: 'jamie@example.com',
		},
	},
};

export default function BlogAuthorPage() {
	const router = useRouter();
	const blogSlug = router.query.blog;
	const blog = typeof blogSlug === 'string' ? blogs[blogSlug] : undefined;

	if (!router.isReady) {
		return <main aria-busy="true">Loading author information…</main>;
	}

	if (!blog) {
		return (
			<main className="author-page">
				<h1>Author information</h1>
				<p>Choose a valid blog to view its author. Add the blog slug as the `blog` query parameter.</p>
			</main>
		);
	}

	const { author } = blog;

	return (
		<main className="author-page">
			<h1>About the author</h1>
			<article className="author-card" aria-label={`Author of ${blog.title}`}>
				{author.avatar ? (
					<img className="author-avatar" src={author.avatar} alt={author.name} />
				) : (
					<div className="author-avatar author-avatar-placeholder" aria-hidden="true">
						{author.name.charAt(0)}
					</div>
				)}
				<div>
					<p className="blog-title">Author of: {blog.title}</p>
					<h2>{author.name}</h2>
					<p className="author-role">{author.role}</p>
					<p>{author.bio}</p>
					<a href={`mailto:${author.email}`}>{author.email}</a>
				</div>
			</article>

			<style jsx>{`
				.author-page {
					max-width: 720px;
					margin: 3rem auto;
					padding: 0 1.25rem;
					color: #202124;
					font-family: system-ui, sans-serif;
				}
				.author-card {
					display: flex;
					align-items: flex-start;
					gap: 1.25rem;
					padding: 1.5rem;
					border: 1px solid #e5e7eb;
					border-radius: 12px;
					background: #fff;
				}
				.author-avatar {
					width: 76px;
					height: 76px;
					flex: 0 0 76px;
					border-radius: 50%;
					object-fit: cover;
				}
				.author-avatar-placeholder {
					display: grid;
					place-items: center;
					background: #eef2ff;
					color: #3730a3;
					font-size: 2rem;
					font-weight: 700;
				}
				.blog-title,
				.author-role {
					color: #62676f;
				}
				.author-card h2 {
					margin: 0.25rem 0;
				}
				.author-card p {
					line-height: 1.6;
				}
				.author-card a {
					color: #1d4ed8;
				}
				@media (max-width: 480px) {
					.author-card {
						flex-direction: column;
					}
				}
			`}</style>
		</main>
	);
}
