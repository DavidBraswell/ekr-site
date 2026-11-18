import { site } from "@/content/site";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
        className="relative border-t-4 border-amber bg-navy text-cream"
        style={{
          backgroundImage: "url('/background.jpg')",
          backgroundRepeat: "repeat",
          backgroundSize: "250px",
        }}
      >
      <div className="absolute inset-0" />
      <div className=" relative mx-auto max-w-6xl px-4 py-12">
            <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
            {/* Left: name and title, centered on each other */}
            <div className="text-center">
                <p className="font-heading font-bold text-xl text-amber">{site.name}</p>
                <p className="text-sm tracking-widest text-cream/70">
                {site.title}
                </p>
            </div>

            <div>
              <Image
                src="/avvo.jpg"
                alt="Eric K. Roberts"
                width={200}
                height={63}
                className="h-auto w-42 md:ml-34 bg-amber p-0.5 md:w-42"
                />
            </div>

            {/* Right: contact info */}
            <div className="space-y-1 text-center md:text-right">
                <p>
                <a href={site.phoneHref} className="hover:text-amber">
                    {site.phone}
                </a>
                </p>
                <p>
                <a href={`mailto:${site.email}`} className="hover:text-amber">
                    {site.email}
                </a>
                </p>
                <p className="text-cream/70">
                {site.address.street}, {site.address.city}, {site.address.state}{" "}
                {site.address.zip}
                </p>
            </div>
            </div>

        <p className="mt-10 border-t border-cream/15 pt-6 text-sm text-cream/70">
          {site.disclaimer}
        </p>
        <p className="mt-2 text-sm text-cream/50">
          © 2026. All rights reserved.
        </p>
      </div>
    </footer>
  );
}