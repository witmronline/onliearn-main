import { cn } from "@/utils";

export interface QuestionCardProps {
  question: string;
  answer: string;
  defaultOpen: boolean;
  class?: string;
  [key: string]: any; // Allow additional props for flexibility
}

export default function QuestionCard({
  question,
  answer,
  defaultOpen = false,
  class: className = "",
  ...rest
}: QuestionCardProps) {
  return (
    <details
      class={cn(
        [
          "group border-base-300 bg-base-100 rounded-xl border p-4 transition-shadow hover:shadow-md",
          className,
          rest?.["class:list"],
        ].filter(Boolean), // This is correct
      )}
      {...(defaultOpen ? { open: true, ...rest } : { ...rest })}
    >
      <summary class="text-base-content cursor-pointer text-lg leading-snug font-semibold select-none marker:content-none">
        <span class="flex items-center justify-between">
          {question}
          <svg
            class="text-base-content/60 ml-2 h-5 w-5 transition-transform duration-200 group-open:rotate-180"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </summary>

      <div class="text-base-content/80 mt-3 text-sm leading-relaxed sm:text-base">
        {answer}
      </div>
    </details>
  );
}
