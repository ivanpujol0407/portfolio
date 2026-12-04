import { motion } from "framer-motion";
import portraitImg from "@/assets/hero/portrait.jpg";
import { timeline } from "@/data/siteContent";

const languages = ["Catalan", "Spanish", "English", "Italian (beginner)", "Danish (beginner)"];

const AboutSection = () => (
  <section id="about" className="scroll-mt-16 bg-cream py-24 md:py-32">
    <div className="container grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="lg:sticky lg:top-28 lg:self-start"
      >
        <img
          src={portraitImg}
          alt="Portrait of Ivan Pujol"
          loading="lazy"
          className="aspect-[4/5] w-full rounded-lg object-cover object-[50%_35%]"
        />
        <p className="mt-3 text-[12px] text-ink-soft">Copenhagen, Denmark</p>
      </motion.div>

      <div>
        <p className="eyebrow text-ink-soft">About</p>
        <h2 className="mt-4 font-serif text-[56px] leading-[0.95] tracking-[-0.01em] md:text-[88px]">
          Hola, I&apos;m <em className="italic text-teal">Ivan</em>.
        </h2>

        <div className="mt-10 space-y-5 text-[17px] leading-[1.7] text-ink/80">
          <p>
            I&apos;m a mechanical engineer in Copenhagen. At Alfa Laval I work on fresh water generators, the systems
            that make fresh water from seawater on offshore platforms.
          </p>
          <p>
            I came to Denmark to write my master&apos;s thesis at DTU. My thesis looked at the aerodynamics of a speedway
            motorcycle, in CFD and in the wind tunnel, and it ended up published in Scientific Reports. I liked
            Copenhagen too much to leave.
          </p>
          <p>Away from work I design things for my 3D printer, mostly lamps. Three of them are in the projects above.</p>
        </div>

        <h3 className="eyebrow mt-16 text-ink-soft">Experience &amp; education</h3>
        <ol className="mt-4 border-b border-ink/15">
          {timeline.map((item, i) => (
            <motion.li
              key={`${item.title}-${item.from}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="grid grid-cols-[84px_1fr] gap-x-4 border-t border-ink/15 py-4 sm:grid-cols-[124px_1fr]"
            >
              <span className="pt-[3px] font-mono text-[12px] leading-snug text-ink-soft">
                {item.from} –<br />
                {item.to}
              </span>
              <div>
                <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="text-[16px] font-semibold">{item.title}</span>
                  <span className="text-[14px] text-ink-soft sm:text-right">{item.place}</span>
                </div>
                {item.note && <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{item.note}</p>}
              </div>
            </motion.li>
          ))}
        </ol>

        <h3 className="eyebrow mt-12 text-ink-soft">Languages</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {languages.map((l) => (
            <li key={l} className="rounded-full border border-ink/20 px-4 py-1.5 text-[13px]">
              {l}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default AboutSection;
