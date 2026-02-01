import Image from "next/image";
import Link from "next/link";
import { Tag } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface HeroBannerProps {
  /** Single-line title (e.g. "Quiet Luxury Redefined.") */
  title?: string;
  /** Legacy: two-line title */
  titleLine1?: string;
  titleLine2?: string;
  description: string;
  ctaPrimaryText: string;
  ctaPrimaryHref: string;
  ctaSecondaryText: string;
  ctaSecondaryHref: string;
  backgroundImage: string;
  className?: string;
}

export default function HeroBanner({
  title,
  titleLine1,
  titleLine2,
  description,
  ctaPrimaryText,
  ctaPrimaryHref,
  ctaSecondaryText,
  ctaSecondaryHref,
  backgroundImage,
  className,
}: HeroBannerProps) {
  const hasSingleTitle = Boolean(title);
  const hasTwoLineTitle = Boolean(titleLine1 || titleLine2);

  return (
    <section className={cn("relative w-full", className)}>
      <div className="relative min-h-[500px] md:min-h-[600px] lg:min-h-[75vh] overflow-hidden">
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-neutral-900/20" />

        {/* Content: left-aligned */}
        <div className="relative h-full flex items-center">
          <div className="container">
            <div className="max-w-xl space-y-6 mt-10">
              <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-sans font-semibold leading-tight tracking-tight mt-5">
                {hasSingleTitle ? (
                  title
                ) : hasTwoLineTitle ? (
                  <>
                    <span className="block">{titleLine1}</span>
                    <span className="block">{titleLine2}</span>
                  </>
                ) : null}
              </h1>
              <p className="text-white/95 text-base md:text-lg font-sans max-w-md">
                {description}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={ctaPrimaryHref}
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-neutral-900 border border-neutral-900 text-xs font-medium tracking-[0.2em] uppercase hover:bg-neutral-100 transition-colors"
                >
                  {ctaPrimaryText}
                </Link>
                <Link
                  href={ctaSecondaryHref}
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent text-white border border-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-white/10 transition-colors"
                >
                  {ctaSecondaryText}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Floating vertical strip: right side */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-2 p-2 bg-white/90 backdrop-blur-sm rounded-l-lg shadow-md">
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded bg-emerald-500/90 text-white hover:bg-emerald-600 transition-colors"
            aria-label="Promotions"
          >
            <Tag className="w-5 h-5" strokeWidth={2} />
          </button>
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded bg-red-500/90 text-white hover:bg-red-600 transition-colors"
            aria-label="Special offer"
          >
            <span className="text-sm font-semibold">£</span>
          </button>
        </div>
      </div>
    </section>
  );
}
