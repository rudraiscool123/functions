import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { gallery } from "@/config/site";

/**
 * Gallery — elegant colour-field placeholders, one per future photo.
 * When real photography is ready, each tile becomes a next/image with
 * the same caption and alt text (labels come from src/config/site.ts).
 */
const PALETTES: Record<string, string> = {
  seswaa: "radial-gradient(130% 130% at 22% 12%, #6f4a2c 0%, #241509 72%)",
  greens: "radial-gradient(130% 130% at 75% 18%, #5a683b 0%, #1d2412 72%)",
  ember: "radial-gradient(130% 130% at 28% 80%, #c2562a 0%, #3a160a 74%)",
  gold: "radial-gradient(130% 130% at 70% 75%, #d6a84e 0%, #3d2c10 74%)",
  amber: "radial-gradient(130% 130% at 30% 25%, #c98c3c 0%, #33200c 74%)",
  cream: "radial-gradient(130% 130% at 70% 20%, #d9c7a2 0%, #4a3a22 76%)",
  smoke: "radial-gradient(130% 130% at 50% 15%, #4a4038 0%, #16100c 74%)",
};

export function GallerySection() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="relative py-24 md:py-32">
      <div className="grain" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="gallery-heading"
            kicker="Gallery"
            title={
              <>
                From our <em>kitchen</em>
              </>
            }
            note="Elegant placeholders today — swapped for real photographs of Mmammidi’s food before launch."
          />
        </Reveal>

        <ul className="mt-14 grid list-none grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {gallery.map((item, i) => {
            /* wide tiles span two columns; tile 6 goes wide on phones only
               so the mosaic never leaves a hole on small screens */
            const span = item.wide
              ? "col-span-2 aspect-[2/1]"
              : i === 5
                ? "col-span-2 aspect-[2/1] md:col-span-1 md:aspect-square"
                : "aspect-square";
            return (
              <li key={item.label} className={span}>
                <Reveal delay={(i % 3) * 0.07} className="h-full">
                  <figure className="group relative h-full overflow-hidden rounded-xl border border-cream/8">
                    <div
                      role="img"
                      aria-label={`Placeholder for a photo of ${item.label.toLowerCase()}`}
                      className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ background: PALETTES[item.palette] }}
                    >
                      {/* subtle plate-ring motif inside the placeholder */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(circle at 50% 50%, transparent 34%, rgba(246,238,222,.05) 35%, transparent 36.5%, transparent 46%, rgba(246,238,222,.04) 47%, transparent 48.5%)",
                        }}
                      />
                    </div>
                    <div className="grain" />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent"
                    />
                    <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full border border-cream/15 bg-ink/40 text-cream/50 backdrop-blur-sm">
                      <Icon name="camera" className="size-4" />
                    </span>
                    <figcaption className="absolute bottom-3 left-4 right-4">
                      <p className="font-display text-base font-light italic text-cream/95 md:text-lg">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-stone">
                        Photo placeholder
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
