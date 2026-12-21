import { Droplets, Hand, ShowerHead } from "lucide-react";
import { directions } from "../content/flaro";
import { ImageSlot } from "./ImageSlot";

const stepIcons = [Droplets, Hand, ShowerHead];

export function HowToUse() {
  return (
    <section id="how-to-use" aria-labelledby="how-to-use-title" className="section-pad">
      <div className="shell">
        <h2 id="how-to-use-title" className="display text-[clamp(2.25rem,5vw,3.75rem)]">
          {directions.heading}
        </h2>

        {/* Phones: photo beside its step. From sm: three columns. */}
        <ol className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-3 sm:gap-6 lg:mt-16 lg:gap-10">
          {directions.steps.map((step, i) => (
            <li
              key={step.name}
              className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-5 sm:flex sm:flex-col sm:items-stretch sm:gap-0"
            >
              <ImageSlot file={step.image} alt={step.alt} width={350} height={502} icon={stepIcons[i]} />
              <div className="border-t border-label pt-4 sm:mt-5">
                <div className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="display text-5xl leading-none">
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-bold">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.name}
                  </h3>
                </div>
                <p className="mt-3 text-graphite sm:text-lg">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="display mt-12 text-2xl sm:text-3xl lg:mt-16">{directions.note}</p>
      </div>
    </section>
  );
}
