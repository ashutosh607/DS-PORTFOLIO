import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useEditorialReveal } from '../../utils/useEditorialReveal';
import RandomReveal from '../common/RandomReveal';
import photographerImg from '../../assets/photographer.webp';
import photographerImg400 from '../../assets/photographer-400w.webp';

const PARAGRAPH_ONE =
  "I'm Dishant Shelar, the founder of DS Photography & Films. My approach to photography is simple — capturing real moments, genuine emotions and the stories that make every celebration unique.";

const PARAGRAPH_TWO =
  'From weddings and pre-wedding shoots to portraits and events, we create timeless photographs that feel true to you.';

export default function ArtAndApproachSection() {
  const [sectionRef, isRevealed] = useEditorialReveal(0.08);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="Meet Dishant Shelar — Photographer and Filmmaker in Mumbai"
      className="meet-section w-full bg-[#FDFCF8] text-[#101010] border-t border-[#E3DBCC] relative overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto w-full px-5 sm:px-8 md:px-10 xl:px-14">
        <div className="meet-grid">
          {/* Column 1: Photographer Portrait */}
          <figure className="meet-portrait m-0">
            <div
              className={`relative w-full aspect-[4/5] rounded-[6px] overflow-hidden bg-[#F3F0E9] meet-portrait-reveal ${
                isRevealed ? 'is-revealed' : ''
              }`}
            >
              <img
                src={photographerImg}
                srcSet={`${photographerImg400} 400w, ${photographerImg} 800w`}
                sizes="(max-width: 359px) 196px, (max-width: 767px) 43vw, (max-width: 1023px) 340px, 450px"
                alt="Dishant Shelar, wedding photographer and filmmaker in Mumbai, holding his camera outdoors"
                title="Dishant Shelar — Founder, DS Photography & Films"
                width="480"
                height="600"
                loading="lazy"
                decoding="async"
                style={{ objectPosition: '50% 24%' }}
                className="meet-portrait-img w-full h-full object-cover select-none block"
              />
            </div>
            <figcaption className="hidden md:block mt-2.5 font-sans text-[12px] text-[#5C574F] tracking-[0.01em]">
              Dishant Shelar — Founder, DS Photography &amp; Films
            </figcaption>
          </figure>

          {/* Column 2 (Desktop/Tablet) / Distributed Grid Rows (Mobile) */}
          <div className="meet-right-col">
            <header className="meet-header">
              <span className="block text-[11px] font-sans tracking-[0.18em] uppercase text-[#625D55] font-medium mb-2">
                BEHIND THE LENS
              </span>
              <h2
                className={`meet-heading font-serif font-normal text-[#101010] meet-heading-reveal ${
                  isRevealed ? 'is-revealed' : ''
                }`}
              >
                Meet Dishant Shelar.
              </h2>
            </header>

            <div className="meet-intro">
              <p className="meet-supporting-intro font-sans font-medium text-[#1E1B18]">
                Photographer &amp; filmmaker based in Mumbai.
              </p>
              <span className="block md:hidden mt-1 font-sans text-[12px] text-[#625D55]">
                Founder · DS Photography &amp; Films
              </span>
            </div>

            <div className="meet-body">
              <div className="space-y-3.5 sm:space-y-4">
                <RandomReveal
                  as="p"
                  className="meet-paragraph font-sans font-normal text-[#3D3A34]"
                  text={PARAGRAPH_ONE}
                  threshold={0.01}
                  minDelay={0}
                  maxDelay={0.65}
                  duration={0.38}
                  blurAmount={3}
                  yOffset={4}
                />

                <RandomReveal
                  as="p"
                  className="meet-paragraph font-sans font-normal text-[#3D3A34]"
                  text={PARAGRAPH_TWO}
                  threshold={0.01}
                  minDelay={0.12}
                  maxDelay={0.75}
                  duration={0.38}
                  blurAmount={3}
                  yOffset={4}
                />
              </div>

              <div className="mt-4 sm:mt-5 lg:mt-6">
                <Link
                  to="/about"
                  className="group/cta editorial-cta-link font-sans focus-visible:outline-2 focus-visible:outline-[#101010] focus-visible:outline-offset-4"
                >
                  <span>Get to know me</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
