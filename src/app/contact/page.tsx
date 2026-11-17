import { site } from "@/content/site";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main className="relative overflow-hidden bg-navy">
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-150"
        style={{
          backgroundImage: "url('/background.jpg')",
          backgroundRepeat: "repeat",
          backgroundSize: "150px",
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

      {/* Card */}
      <div className="relative mx-auto max-w-3xl px-4 py-12 md:py-20 ">
        <div className="bg-cream/90 p-6 text-navy shadow-2xl shadow-black md:p-10">
          <h1 className="text-center font-heading text-3xl md:text-4xl">
            Send a Message
          </h1>
          <div className="mx-auto mt-3 h-0.5 w-full max-w-24 bg-amber" />
          <p className="mx-auto mt-5 max-w-md text-center text-lg">
            Do you think you have a case? Please fill out the free online evaluation form.
          </p>

          <div className="mt-8">
            <ContactForm />
          </div>

          <p className="mt-6 text-center text-xs leading-relaxed text-navy/60">
            Sending a message does not create an attorney-client relationship.
            Please do not include confidential information.
          </p>

          <div className="mt-8 grid gap-4 border-t border-navy/15 pt-6 text-center text-sm md:grid-cols-3">
            <div>
              <p className="font-semibold">Call</p>
              <a href={site.phoneHref} className="hover:text-amber">
                {site.phone}
              </a>
            </div>
            <div>
              <p className="font-semibold">Email</p>
              <a href={`mailto:${site.email}`} className="break-all hover:text-amber">
                {site.email}
              </a>
            </div>
            <div>
              <p className="font-semibold">Visit</p>
              <p>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}