// "Dirac for the aroos / Eid / every day / your shop": the hero headline, using React Bits RotatingText.
import RotatingText from '../reactbits/RotatingText';

interface Props {
  lead: string;
  endings: string[];
}

export default function HeroHeadline({ lead, endings }: Props) {
  return (
    <h1 className="hero-title">
      <span className="hero-lead">{lead}</span>{' '}
      <RotatingText
        texts={endings}
        mainClassName="hero-rotate"
        effect="slide"
        direction="up"
        splitBy="characters"
        staggerFrom="first"
        staggerDuration={0.022}
        rotationInterval={2600}
        transition={{ type: 'spring', damping: 30, stiffness: 380 }}
      />
    </h1>
  );
}
