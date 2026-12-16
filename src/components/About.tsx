import { about } from "../content/flaro";

/** Brand point of view: the label band widened into a full section. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="on-black section-pad bg-label text-bottle">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-7">
          <h2 id="about-title" className="sr-only">
            About FLARO
          </h2>
          <p className="display text-[clamp(2.25rem,6vw,4.5rem)] font-normal leading-[1.02]">{about.statement}</p>
        </div>
        <div className="flex flex-col justify-end gap-6 lg:col-span-5 lg:pb-2">
          <p className="text-lg leading-relaxed text-bottle sm:text-xl">{about.statementContinued}</p>
          <p className="leading-relaxed text-mist sm:text-lg">{about.body}</p>
          <p className="border-t border-smoke pt-6 text-sm font-medium text-mist">{about.promise}</p>
        </div>
      </div>
    </section>
  );
}
