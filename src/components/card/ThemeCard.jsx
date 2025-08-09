import { Monitor, Smartphone, Droplet } from "lucide-preact";
import Image from "../base/Image";
import Container from "../layout/Container";

export default function ThemeCard({
  name,
  href,
  desktopImg,
  mobileImg,
  price,
  badge,
  feature,
}) {
  return (
    <Container boundingX="full" boundingY="full" as="card" className="max-w-2xl">
      <article className="group flex cursor-pointer flex-col gap-4">
        {/* Image Preview */}
        <div className="relative overflow-hidden rounded-2xl shadow-sm transition hover:shadow-lg">
          <a
            href={href}
            aria-label={`Details about the ${name} theme`}
            className="pointer-events-none block"
          >
            <div className="relative h-72 lg:h-80">
              {/* Toggle Device Label */}
              <div
                className="bg-base-content/10 text-base-content/90 absolute top-2 left-2 z-10 flex h-[20px] w-[90px] items-center justify-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium select-none"
                title="Toggle View (hover to switch)"
              >
                <div className="flex items-center gap-1 group-hover:hidden">
                  <Monitor className="text-accent h-4 w-4" strokeWidth={1.5} />
                  <span>Desktop</span>
                </div>
                <div className="hidden items-center gap-1 group-hover:flex">
                  <Smartphone className="text-accent h-4 w-4" strokeWidth={1.5} />
                  <span>Mobile</span>
                </div>
              </div>

              {/* Desktop Preview */}
              <img
                src={desktopImg}
                alt={`Desktop preview for ${name} theme`}
                className="absolute inset-0 h-full w-full object-cover opacity-100 transition-opacity duration-700 group-hover:opacity-0"
                loading="lazy"
                decoding="async"
              />

              {/* Mobile Preview */}
              <img
                src={mobileImg}
                alt={`Mobile preview for ${name} theme`}
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                loading="lazy"
                decoding="async"
              />
            </div>
          </a>
        </div>

        {/* Meta Info */}
        <div className="text-base-content px-1 text-sm">
          <div className="mb-2 flex items-center justify-between">
            <h4 className="text-base-content text-lg font-semibold tracking-tight">
              {name}
            </h4>
            <div
              className="badge flex items-center gap-1 text-xs font-medium"
            >
              <Droplet className="h-4 w-4" strokeWidth={1.5} />
              {feature}
            </div>
          </div>

          <div className="text-base-content/80 flex items-center justify-between text-xs font-medium">
            <p>{price}</p>
            {badge && (
              <div spacing={false} className="badge px-2 py-0.5">
                {badge}
              </div>
            )}
          </div>
        </div>
      </article>
    </Container>
  );
}
