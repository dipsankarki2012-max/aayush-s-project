import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader, ShopShell } from "@/components/shop/shop-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Bhada Pasal" },
      {
        name: "description",
        content:
          "Visit Bhada Pasal in Lalitpur, call us, or send a message about kitchenware and orders.",
      },
    ],
  }),
  component: ContactPage,
});

const faqs = [
  {
    q: "Do you deliver outside Kathmandu Valley?",
    a: "Yes. We ship nationwide through our courier partners. Delivery usually takes 2–5 working days, and cash on delivery is available in most cities.",
  },
  {
    q: "Can I return a piece if it isn’t right?",
    a: "Unused items in their original packaging can be returned within 7 days. Bring them to the store or call us to arrange a pickup.",
  },
  {
    q: "Are the products induction friendly?",
    a: "Most of our cookware is induction compatible and it is listed on each product page. If you are unsure, message us with the item name.",
  },
  {
    q: "Can I pay with eSewa or Khalti?",
    a: "Yes. This demo storefront simulates wallet payments, and the live store accepts eSewa, Khalti and cash on delivery.",
  },
];

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Message ready to send — this demo does not deliver email yet.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <ShopShell>
      <PageHeader
        eyebrow="Contact"
        title="Come in, call, or write to us."
        description="Whether you need help choosing a pressure cooker or tracking an order, a real person at the pasal will answer."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="space-y-4">
            {[
              {
                Icon: MapPin,
                title: "Visit the store",
                lines: ["Jhamsikhel Road", "Lalitpur 44700, Nepal"],
              },
              {
                Icon: Phone,
                title: "Call or message",
                lines: ["+977 1 555 0148", "+977 98 44 55 66 77"],
              },
              {
                Icon: Mail,
                title: "Email",
                lines: ["hello@bhadapasal.com", "orders@bhadapasal.com"],
              },
              {
                Icon: Clock,
                title: "Store hours",
                lines: ["Sun – Fri · 9:30 am – 7:30 pm", "Saturday · 11 am – 5 pm"],
              },
            ].map(({ Icon, title, lines }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-border/70 p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-benefits-background/60">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg">{title}</h2>
                  {lines.map((line) => (
                    <p key={line} className="mt-0.5 text-sm text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div>
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-border/70 bg-benefits-background/30 p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl">Send a message</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Tell us what you are looking for and we will point you in the right direction.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium">Your name</span>
                  <input
                    className={inputClass}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    autoComplete="name"
                    placeholder="Sita Sharma"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium">Email</span>
                  <input
                    type="email"
                    className={inputClass}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium">Message</span>
                  <textarea
                    className="min-h-32 w-full rounded-xl border border-border bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                    placeholder="I’m looking for a 3-litre pressure cooker…"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                <Send className="size-4" aria-hidden="true" />
                Send message
              </button>
            </form>

            <div className="mt-8">
              <h2 className="font-display text-2xl">Quick answers</h2>
              <div className="mt-4 divide-y divide-border/70 border-y border-border/70">
                {faqs.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
                      {faq.q}
                      <span className="text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ShopShell>
  );
}
