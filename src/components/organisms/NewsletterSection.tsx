import Image from "next/image";
import { cn } from "@/lib/utils/cn";

const newsletterImage =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80";

export default function NewsletterSection({ className }: { className?: string }) {
  return (
    <section className={cn("section-spacing bg-neutral-50", className)}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Form */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900">
              Join Our Newsletter Now
            </h2>
            <p className="text-neutral-600 text-base max-w-lg">
              Elevate your inbox. Be the first to receive exclusive previews of our new collections and private sales.
            </p>
            <form className="space-y-5 max-w-md">
              <div>
                <label htmlFor="newsletter-name" className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
                  YOUR NAME
                </label>
                <input
                  id="newsletter-name"
                  type="text"
                  placeholder="Jane Doe"
                  className="w-full px-4 py-3 border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
                  aria-label="Your name"
                />
              </div>
              <div>
                <label htmlFor="newsletter-email" className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
                  YOUR EMAIL
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="jane@example.com"
                  className="w-full px-4 py-3 border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
                  aria-label="Email address"
                  required
                />
              </div>
              <div>
                <label htmlFor="newsletter-subject" className="block text-xs font-medium text-neutral-700 tracking-widest uppercase mb-2">
                  SUBJECT
                </label>
                <input
                  id="newsletter-subject"
                  type="text"
                  placeholder="Interested in..."
                  className="w-full px-4 py-3 border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-sm"
                  aria-label="Subject"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-3.5 bg-neutral-900 text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-neutral-800 transition-colors"
              >
                SUBMIT
              </button>
            </form>
          </div>

          {/* Right: Image */}
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[500px] overflow-hidden bg-neutral-200">
            <Image
              src={newsletterImage}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
