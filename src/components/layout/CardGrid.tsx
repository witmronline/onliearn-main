// import BlogCard from "../card/BlogCard";
import BlogCard from "@/components/card/BlogCard";
import ToolCard from "../card/ToolCard";
import ThemeCard from "../card/ThemeCard";
import CourseCard from "../card/CourseCard";
import PricingCard from "../card/PricingCard";
import FeatureCard from "../card/FeatureCard";
import TestimonialCard from "../card/TestimonialCard";

interface CardGridProps<T> {
  items: T[];
  type:
    | "tools"
    | "courses"
    | "themes"
    | "blogs"
    | "pricing"
    | "features"
    | "testimonials";
  className?: string;
  emptyMessage?: string;
}

export default function CardGrid<T>({
  items,
  type,
  className = "",
  emptyMessage = "No results found",
}: CardGridProps<T>) {

  const getCard = (item: T, index: number) => {
    // console.log(type, ite)
    switch (type) {
      case "tools":
        return <ToolCard {...item} />;
      case "courses":
        return <CourseCard {...item} />;
      case "themes":
        return <ThemeCard {...item} />;
      case "blogs":
        return <BlogCard  {...item} />;
      case "pricing":
        return <PricingCard {...item} />;
      case "features":
        return <FeatureCard {...item} />;
      case "testimonials":
        return <TestimonialCard {...item} />;
      default:
        return null;
    }
  };

  const gridClass = (() => {
    switch (type) {
      case "tools":
        return "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
      case "courses":
        return "grid gap-6 sm:grid-cols-2";
      case "themes":
        return "grid gap-6 sm:grid-cols-2 md:grid-cols-3";
      case "blogs":
        return "grid gap-6 md:grid-cols-2 lg:grid-cols-3";
      default:
        return "grid gap-6 sm:grid-cols-2";
    }
  })();

  return (
    <div className={`space-y-8 ${className}`}>
      <div className={gridClass}>
        {items.length === 0 ? (
          <div className="text-base-content/60 col-span-full py-12 text-center">
            <h3 className="text-lg font-semibold">{emptyMessage}</h3>
            <p className="text-base-content/50 mt-2 text-sm">
              Try adjusting your filters or content.
            </p>
          </div>
        ) : (
          items.map(getCard)
        )}
      </div>
    </div>
  );
}
