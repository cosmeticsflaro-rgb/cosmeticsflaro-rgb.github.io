import { faqs } from "../content/flaro";
import { Accordion } from "./Accordion";
import { BuyLink } from "./BuyLink";

export function Faq() {
  return (
    <section id="faqs" aria-labelledby="faqs-title" className="section-pad bg-porcelain">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-4">
          <h2 id="faqs-title" className="display text-[clamp(2.25rem,4.4vw,3.75rem)] lg:sticky lg:top-28">
            Frequently asked questions
          </h2>
        </div>
        <div className="lg:col-span-8">
          <Accordion
            size="lg"
            items={faqs.map((f, i) => ({
              id: `faq-${i + 1}`,
              title: f.q,
              content:
                f.link === "store" ? (
                  <p>
                    {f.a}{" "}
                    <BuyLink variant="text" cta="faq">
                      Shop FLARO
                    </BuyLink>
                  </p>
                ) : (
                  <p>{f.a}</p>
                ),
            }))}
          />
        </div>
      </div>
    </section>
  );
}
