import { Droplets, Hand, ShowerHead } from "lucide-react";
import { directions } from "../content/flaro";
import { ImageSlot } from "./ImageSlot";

const stepIcons = [Droplets, Hand, ShowerHead];
// Photos: Karola G on Pexels (Pexels License), composited with the FLARO packshot.
const stepAlts = [
  "Woman in the shower, seen from behind, working shampoo into her wet hair and scalp, with a bottle of FLARO Revitalize & Strengthen Shampoo in the foreground.",
  "Close-up of fingertips gently massaging shampoo into a rich lather on the scalp, with a bottle of FLARO Revitalize & Strengthen Shampoo in the foreground.",
  "Woman rinsing her hair under the shower stream, with a bottle of FLARO Revitalize & Strengthen Shampoo in the foreground.",
];

export function HowToUse() {
  return (
    <section id="how-to-use" aria-labelledby="how-to-use-title" className="section-pad">
      <div className="shell">
        <h2 id="how-to-use-title" className="display text-[clamp(2.25rem,5vw,3.75rem)]">
          {directions.heading}
        </h2>

        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:mt-16 lg:gap-10">
          {directions.steps.map((step, i) => (
            <li key={step.title} className="flex flex-col">
              <ImageSlot file={step.image} alt={stepAlts[i]} width={1200} height={900} icon={stepIcons[i]} />
              <div className="mt-5 flex items-baseline gap-4 border-t border-label pt-4">
                <span aria-hidden="true" className="display text-5xl leading-none">
                  {i + 1}
                </span>
                <p className="text-lg font-semibold leading-snug">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="display mt-12 text-2xl sm:text-3xl lg:mt-16">{directions.note}</p>
      </div>
    </section>
  );
}
