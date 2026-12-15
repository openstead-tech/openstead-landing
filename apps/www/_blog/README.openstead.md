# Publishing an Openstead blog post

Add an MDX file named `YYYY-MM-DD-slug.mdx` in this directory. Include `title`, `description`, `date`, and `publisher: Openstead` in its frontmatter. The existing content build publishes the post to `/blog/slug` and adds it to `/rss.xml` automatically. Use `draft: true` to keep it out of RSS. Future-dated posts enter RSS after a rebuild on or after their publication date.

The inherited Supabase posts have no `publisher: Openstead` field, so they are excluded from the Openstead feed.
