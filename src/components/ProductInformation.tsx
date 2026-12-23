import { marketedBy, productInformation } from "../content/flaro";

export function ProductInformation() {
  return (
    <section id="product-information" aria-labelledby="product-information-title" className="section-pad">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-7">
          <h2 id="product-information-title" className="display text-[clamp(2.25rem,4.4vw,3.75rem)]">
            Product information
          </h2>
          <dl className="mt-10 border-t border-label">
            {productInformation.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-hairline py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-sm font-semibold">{k}</dt>
                <dd className="text-graphite">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="content-start lg:col-span-4 lg:col-start-9 lg:pt-[5.5rem]">
          <div className="border-t border-label pt-5">
            <h3 className="text-sm font-semibold">{marketedBy.heading}</h3>
            <address className="mt-3 not-italic leading-relaxed text-graphite">
              {marketedBy.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
