export interface Props {
  showCompactHero?: boolean;
  filterType?: string;
  filterValue?: string;
}

export default function BlogHeader({
  showCompactHero = false,
  filterType = "",
  filterValue = "",
}: Props) {
  let title = "Curated Insights on Online Earning";
  let description =
    "No-fluff articles, tools, and strategies to help you build and grow income online — one smart step at a time.";

  if (filterType === "category" && filterValue) {
    title = `Posts in category \"${filterValue}\"`;
    description = `Explore posts in the \"${filterValue}\" category — curated for your interests in online earning.`;
  } else if (filterType === "tag" && filterValue) {
    title = `Posts tagged with \"${filterValue}\"`;
    description = `Posts tagged with \"${filterValue}\" — actionable insights and resources to help you grow.`;
  }

  return (
    <div
      class={`mx-auto max-w-3xl text-center ${showCompactHero ? "mt-12" : "mt-16"}`}
    >
      {!showCompactHero && (
        <p class="text-base-content/60 mb-3 text-sm tracking-wide uppercase">
          Onlinearn Blog
        </p>
      )}

      <h1
        class={`${
          showCompactHero
            ? "text-3xl leading-tight font-semibold capitalize"
            : "text-4xl leading-tight font-semibold md:text-5xl"
        } text-base-content`}
      >
        {title}
      </h1>

      {!showCompactHero && (
        <p class="text-base-content/70 mt-4 text-lg">{description}</p>
      )}
    </div>
  );
}
