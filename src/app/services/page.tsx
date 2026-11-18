import Link from "next/link";
import { site } from "@/content/site";

export const metadata = { title: "Services" };

export default function Services() {
  
  const injury = [...site.practiceAreas.injury, ...site.practiceAreas.other];

  return (
    <main>
      <section
        className="border-y-7 border-amber bg-navy text-cream"
        style={{
          backgroundImage: "url('/background.jpg')",
          backgroundRepeat: "repeat",
          backgroundSize: "150px",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20"> 
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl leading-tight md:text-5xl [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_16px_rgba(0,0,0,0.4)]">
              Our firm is dedicated to{" "}
              <span className="text-amber">righting the wrong</span> that you have
              experienced.
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-cream md:text-2xl [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_16px_rgba(0,0,0,0.4)]">
              Some cases are time sensitive, so speak to a lawyer{" "}
              <strong className="italic text-amber">before</strong> speaking to anyone else, such as an insurance adjuster.
            </p>
          </div>
        </div>
      </section>

           
      <section className="bg-cream/80">
      
        <div className="mx-auto max-w-6xl px-4 py-14">
          
          <h2 className="mx-auto max-w-2xl text-center font-heading text-2xl leading-snug md:text-3xl">
            We provide sincere and personal legal representation to
            victims who have been wronged or injured in:
          </h2>
          
          <ul className="mt-10 grid gap-x-8 md:grid-cols-2">
            {injury.map((area, index) => (
              <li
                key={area}
                className={`p-6 text-center ${
                  injury.length % 2 !== 0 && index === injury.length - 1
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <span className="inline-block underline decoration-amber underline-offset-3 px-6 pb-3 font-heading text-2xl">
                  {area}
                </span>
              </li>
            ))}
          </ul>
        </div>
      


        <div className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="mx-auto max-w-2xl text-center font-heading text-2xl leading-snug md:text-3xl">
            As well as in any and all criminal cases where charges may be filed against you:</h2>
        {/* <div className="mx-auto mt-1 h-0.5 w-full max-w-md bg-black" /> */}
          <ul className="mt-10 grid gap-x-12 md:grid-cols-3">
            {site.practiceAreas.criminal.map((court) => (
            <li key={court} className="p-6 text-center underline decoration-amber underline-offset-3 font-heading text-2xl">
                {court}
            </li>
            ))}
          </ul>

        </div>
      </section>

    
  <section className="bg-cream/80 px-4 pb-12">
    <div className="mx-auto max-w-120 border-2 border-amber bg-white p-8 text-center text-navy shadow-xl shadow-black/20">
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
          className="inline-block border border-navy/40 px-6 py-3 font-semibold text-navy transition-colors duration-200 hover:bg-navy/5"
        >
          Send a Message
        </Link>
      </div>
    </div>
  </section>
    </main>
  );
}