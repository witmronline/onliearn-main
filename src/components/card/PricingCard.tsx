import { cn } from "@/utils";
import { Check, CheckCircle2, BadgeCheck } from "lucide-preact";

export interface PricingCardProps {
  badge?: string;
  title: string;
  features: { text: string; icon: any }[];
  price?: string;
  highlight?: string;
  iconComponent?: any;
  class: string;
}

export default function PricingCard({
  badge,
  title,
  features,
  price,
  highlight,
  iconComponent = null,
  class: className = "",
}: PricingCardProps) {
  return (
    <div
      class={cn([
        "border-base-300/40 bg-base-200/60 relative space-y-6 rounded-2xl border p-6 shadow-xl backdrop-blur-md transition-all hover:shadow-2xl md:p-8",
        highlight && "ring-primary/30 ring-2",
        className,
      ])}
    >
      {/* <!-- Highlight Glow Layer --> */}
      {highlight && (
        <div class="from-primary/20 absolute -inset-[1px] -z-10 rounded-[inherit] bg-gradient-to-br to-transparent opacity-25 blur-lg" />
      )}

      {/* <!-- Top Section: Badge + Highlight Text --> */}
      <div class="flex items-center justify-between">
        <span class="text-base-content/70 text-xs tracking-wide uppercase">
          {badge}
        </span>
        {highlight && (
          <span class="text-primary text-xs font-semibold">Most Popular</span>
        )}
      </div>

      {/* <!-- Title --> */}
      <h3 class="text-base-content text-2xl font-bold tracking-tight">
        {title}
      </h3>

      {/* <!-- Divider --> */}
      <div class="bg-base-100/30 h-px"></div>

      {/* <!-- Feature List --> */}
      <ul class="space-y-3">
        {features.map(({ icon, text }) => (
          <li class="text-base-content flex items-start gap-3 text-sm leading-snug">
            {/* <component is={icon} class="text-primary mt-0.5 size-4" /> */}
            <span>{text}</span>
          </li>
        ))}
      </ul>

      {/* <!-- Divider --> */}
      <div class="bg-base-100/30 h-px"></div>

      {/* <!-- Bottom Section: Price & CTA --> */}
      <div class="flex items-end justify-between">
        <div>
          <p class="text-base-content text-xl font-bold">{price}</p>
          <p class="text-base-content/60 mt-1 text-xs">One-time payment</p>
        </div>
        <a
          href="#buy"
          class="btn btn-outline btn-sm border-primary text-primary hover:bg-primary/10 rounded-lg"
        >
          Add Plan
        </a>
      </div>
    </div>
  );
}
