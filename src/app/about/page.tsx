import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata = { title: "About" };

const tile = {
  backgroundImage: "url('/background.jpg')",
  backgroundRepeat: "repeat",
  backgroundSize: "150px",
};

export default function About() {
  return (
    <main>


    
      <section className="bg-cream/80">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-5">
          <div
            className="flex justify-center items-center border-4 border-amber bg-navy p-4 md:col-span-2"
            style={tile}
          >
            <Image
              src="/eric.png"
              alt="Eric K. Roberts Portrait"
              width={610}
              height={875}
              className="h-auto w-64 md:w-full"
            />
          </div>
            <div className="space-y-6 md:col-span-3 md:self-start">
              <div>
                <h1 className="font-heading text-3xl underline underline-offset-5 decoration-2 decoration-amber leading-tight md:text-4xl">
                  About <span className="text-amber">Eric K. Roberts</span>
                </h1>
              </div>

              {site.bio.map((p, i) => (
                <p
                  key={p}
                  className={i === 0 ? "text-xl leading-relaxed" : "text-lg leading-relaxed"}
                >
                  {p}
                </p>
              ))}
            </div>
        </div>
      </section>


      {/* Closing box
      <section className="bg-cream/80 px-4 py-12">
        <div className="mx-auto max-w-xl border-2 border-amber bg-white p-8 text-center text-navy shadow-xl shadow-black/20">
          <p className="font-heading text-2xl">Have a legal matter to discuss?</p>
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
      </section> */}
    </main>
  );
}