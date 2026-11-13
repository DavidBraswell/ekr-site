import Image from "next/image";
import { site } from "@/content/site";
import Link from "next/link";
import StarRating from "@/components/StarRating";
import GoogleLogo from "@/components/GoogleLogo";
import ReviewText from "@/components/ReviewText";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="border-y-7 border-amber bg-navy text-cream">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 md:grid-cols-2">
          <div className="py-10 md:self-center md:py-0">
            <h1 className="font-heading text-4xl md:text-5xl">
              Wronged in Mobile? You don&apos;t have to fight alone.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-cream/80">
              Sincere, personalized legal representation for injury victims and people facing criminal charges.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={site.phoneHref}
                className="inline-block bg-amber px-6 py-3 font-semibold text-navy transition duration-200 hover:-translate-y-0.5 hover:-translate-x-1 hover:shadow-lg hover:shadow-amber/40"
              >
                Call {site.phone}
              </a>
              <Link 
                href="/about"
                className="inline-block border border-cream/40 px-6 py-3 font-semibold text-cream hover:bg-cream/10"
              >About Eric</Link>
            </div>
          </div>

          <Image
            src="/eric-hero.png"
            alt="Eric K. Roberts"
            width={610}
            height={875}
            priority
            className="mx-auto h-auto w-64 md:w-full md:max-w-md"
          />
        </div>
      </section>

      {/* Testimonial Cards */}
      <section id="testimonials" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-semibold text-navy text-center underline underline-offset-4 decoration-amber/60 text-3xl">Client Testimonials</h2>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm">
            <GoogleLogo/>
            <StarRating rating={5} />
            <span>{site.googleRating} on Google · {site.googleReviewCount} reviews </span>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {site.testimonials.map((t) => (
                  <blockquote key={t.name} className="flex flex-col border border-navy/15 bg-white p-6 text-navy">
                    {(t.rating || t.source === "Google") && (
                      <div className="mb-3 flex items-center justify-between">
                        {t.rating ? <StarRating rating={t.rating} /> : <span />}
                        {t.source === "Google" && (
                          <span className="flex items-center gap-1.5 text-xs text-navy/60">
                            <GoogleLogo className="h-4 w-4" />
                            Google review
                          </span>
                        )}
                      </div>
                    )}
                    <ReviewText text={t.quote} />
                    <footer className="mt-auto pt-4 font-semibold">{t.name}</footer>
                  </blockquote>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}