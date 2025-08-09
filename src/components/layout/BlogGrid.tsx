import BlogCard from "../card/BlogCard";

interface Props {
  posts: [];
  class?: string;
}

export default function BlogGrid({
  posts,
  class: className = "",
  ...props
}: Props) {
  return (
    <section
      aria-label="Blog posts"
      {...props}
      class={["mx-auto", "w-full", className].join()}
    >
      <ul
        class="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3"
        role="list"
      >
        {posts.map((post) => {
          const {
            title,
            description = "",
            heroImage = "https://via.placeholder.com/400x200",
            tags = [],
            readTime,
            pubDate,
          } = post.data;

          return (
            <li role="listitem">
              <BlogCard
                title={title}
                description={description}
                image={heroImage}
                url={`/blog/${post.slug}`}
                tags={tags}
                readTime={readTime}
                pubDate={pubDate}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
