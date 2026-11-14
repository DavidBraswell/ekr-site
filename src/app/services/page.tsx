import Link from "next/link";
import { site } from "@/content/site";

export const metadata = { title: "Services" };

export default function Services() {
  
  const injury = [...site.practiceAreas.injury, ...site.practiceAreas.other];

  return (
    <main>
      
      <section className="border-y-7  border-amber bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <h1 className="mt-3 max-w-3xl font-heading text-4xl md:text-5xl">
            Have you been wronged or injured?
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-cream/80">
            If so, you should not speak to an insurance adjuster or anyone
            until you have spoken to a lawyer as soon as possible.
          </p>
        </div>
      </section>

    
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <p className="text-lg leading-relaxed">
            All cases have a certain length of time by which you must file your
            lawsuit; therefore, it is very important that you speak with an
            attorney as soon as possible.
          </p>
          <p className="border-l-4 border-amber pl-6 font-heading text-2xl leading-snug">
            Our firm is dedicated to righting the wrong that you have
            experienced.
          </p>
        </div>
      </section>

     
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="mx-auto max-w-2xl text-center font-heading text-2xl leading-snug md:text-3xl">
            Our firm provides sincere and personal legal representation to
            victims who have been injured in:
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-amber" />

          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {injury.map((area, i) => (
              <li
                key={area}
                className="flex items-center gap-5 border border-navy/10 bg-cream p-6 shadow-sm shadow-navy/10 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg md:last:odd:col-span-2"
              >
                <span className="font-heading text-4xl text-amber">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-heading text-xl">{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

     
      <section className="border-y-7 border-amber bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-center font-heading text-3xl">Criminal Cases</h2>

          <ol className="mt-10 grid gap-px bg-cream/15 md:grid-cols-3">
            {site.practiceAreas.criminal.map((court) => (
              <li
                key={court}
                className="bg-navy p-8 text-center font-heading text-2xl"
              >
                {court}
              </li>
            ))}
          </ol>

          <p className="mt-8 text-center text-lg text-cream/80">
            Any and all cases whereby charges may be filed against you.
          </p>
        </div>
      </section>

    
      <section className="mx-auto max-w-6xl px-4 py-14 text-center">
        <p className="font-heading text-2xl">Not sure where your case fits?</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href={site.phoneHref}
            className="inline-block bg-amber px-6 py-3 font-semibold text-navy transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber/40"
          >
            Call {site.phone}
          </a>
          <Link
            href="/contact"
            className="inline-block border border-navy/30 px-6 py-3 font-semibold transition-colors duration-200 hover:bg-navy/5"
          >
            Send a Message
          </Link>
        </div>
      </section>
    </main>
  );
}