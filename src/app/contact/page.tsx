import { Metadata } from "next";
import ContactForm from "./ContactForm";
import { MapPin, Phone, Mail } from "lucide-react";
import { generateSEO } from "@/lib/utils/seo";

export const metadata: Metadata = generateSEO({
  title: "Contact",
  description: "Get in touch with Nam's Ropa.",
  canonical: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container py-8 lg:py-12">
      <h1
        className="text-3xl md:text-4xl font-sans font-semibold text-neutral-900 mb-2"
      >
        Contact Us
      </h1>
      <p className="text-neutral-600 mb-10 max-w-xl">
        Have a question or feedback? We&apos;d love to hear from you.
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6">
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 shrink-0 text-neutral-500 mt-0.5" />
            <div>
              <p className="font-medium text-neutral-900">Visit us</p>
              <p className="text-sm text-neutral-600">
                30 N. Gould St, Suite R, Wyoming, Sheridan, USA - 02801
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone className="w-5 h-5 shrink-0 text-neutral-500 mt-0.5" />
            <div>
              <p className="font-medium text-neutral-900">Call us</p>
              <a href="tel:+13073102686" className="text-sm text-neutral-600 hover:text-neutral-900">
                +1 (307) 310-2686
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Mail className="w-5 h-5 shrink-0 text-neutral-500 mt-0.5" />
            <div>
              <p className="font-medium text-neutral-900">Email</p>
              <a href="mailto:sales@namisropas.com" className="text-sm text-neutral-600 hover:text-neutral-900">
                sales@namisropas.com
              </a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
