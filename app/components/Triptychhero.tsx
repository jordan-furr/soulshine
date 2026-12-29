import Image from 'next/image';
import Link from 'next/link';

type TriptychHeroProps = {
  eyebrow?: string;
  headline?: string;
  cta?: string;
};

export default function TriptychHero({
  eyebrow = 'Psycho-Spiritual Guidance and Healing',
  headline = 'Come home to your soul, your truth, your light',
  cta = 'Free Consultation',
}: TriptychHeroProps) {
  return (
    <section className="triptych" aria-label="Hero">
      <div className="triptych__panel-left reveal">
        <Image
          src="/images/sarah-drum.jpeg"
          alt="Painted portrait of Sarah with her drum, an eagle and a wolf"
          fill
          priority
          sizes="33vw"
          className="triptych__image"
        />
      </div>

      <div className="triptych__panel-center">
        <p className="triptych__eyebrow">{eyebrow}</p>
        <h1 className="triptych__headline reveal">{headline}</h1>
        <Link href="/contact" className="triptych__cta">
          {cta}
        </Link>
      </div>

      <div className="triptych__panel-right reveal">
        <Image
          src="/images/sarah-drum-jungle.webp"
          alt="Painted portrait of Sarah playing her drum beside a jungle waterfall"
          fill
          priority
          sizes="33vw"
          className="triptych__image"
        />
      </div>
    </section>
  );
}