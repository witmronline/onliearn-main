// Components
import SectionHeader from "./SectionHeader";
import BlogCard from "../card/BlogCard";
import CourseCard from "../card/CourseCard";
import ToolCard from "../card/ToolCard";
import ThemeCard from "../card/ThemeCard";

// Props with type inference
interface BlogItem {}
interface GenericItem {
  title: string;
  description: string;
  image?: string;
  [key: string]: any;
}

interface Props {
  id: string;
  title: string;
  color?: string;
  description: string;
  items: BlogItem[] | GenericItem[];
  type: "blog" | "course" | "tool" | "theme";
}

export default function ContentSection({
  id,
  title,
  color,
  description,
  items,
  type,
}: Props) {
  return (
    <div id={id} class="min-h-screen scroll-mt-24">
      {type === "blog" && (
        <ul class="grid list-none grid-cols-1 gap-6 sm:grid-cols-2">
          {(items as BlogItem[]).length > 0
            ? (items as BlogItem[]).map((post) => (
                <li>
                  <BlogCard
                    {...post.data}
                    image={
                      post.data.heroImage ??
                      "https://via.placeholder.com/400x200"
                    }
                    url={`/blog/${post.slug}`}
                  />
                </li>
              ))
            : Array.from({ length: 2 }).map(() => (
                <li>
                  <div></div>
                </li>
              ))}
        </ul>
      )}

      {type === "course" && (
        <div class="grid gap-6 sm:grid-cols-2">
          {(items as GenericItem[]).length > 0
            ? (items as GenericItem[]).map((course) => (
                <CourseCard {...course} />
              ))
            : Array.from({ length: 2 }).map(() => <div />)}
        </div>
      )}

      {type === "tool" && (
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(items as GenericItem[]).length > 0
            ? (items as GenericItem[]).map((tool) => <ToolCard {...tool} />)
            : Array.from({ length: 4 }).map(() => <div />)}
        </div>
      )}

      {type === "theme" && (
        <div class="grid gap-6 bg-amber-200 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {(items as GenericItem[]).length > 0
            ? (items as GenericItem[]).map((theme) => <ThemeCard {...theme} />)
            : Array.from({ length: 4 }).map(() => <div />)}
        </div>
      )}
    </div>
  );
}
