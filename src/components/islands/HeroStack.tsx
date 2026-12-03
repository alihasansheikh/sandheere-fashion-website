// Home page hero: a stack of real dirac photos that swap like fabrics laid out on the shop counter.
// Built on React Bits CardSwap (src/components/reactbits). Swipe or drag a card, or use the arrow keys.
import { useEffect, useState } from 'react';
import CardSwap, { Card } from '../reactbits/CardSwap';

export interface StackItem {
  src: string;
  srcSm: string;
  alt: string;
  collection: string;
  code: string;
}

interface Props {
  items: StackItem[];
}

export default function HeroStack({ items }: Props) {
  // Smaller cards on phones so the stack fits beside nothing and above the fold.
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)');
    const sync = () => setSmall(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const width = small ? 196 : 300;
  const height = Math.round(width * 1.5);

  return (
    <CardSwap
      width={width}
      height={height}
      cardDistance={small ? 30 : 52}
      verticalDistance={small ? 30 : 56}
      depth={90}
      skewAmount={4}
      visibleCards={4}
      delay={4200}
      hoverSpread={0.1}
      dim={0.18}
      cardRadius={22}
      theme="light"
      className="hero-stack"
      label="Dirac designs from the shop. Use the arrow keys to see the next one."
    >
      {items.map((item, i) => (
        <Card key={item.code}>
          <figure className="hs-card">
            <img
              src={item.srcSm}
              srcSet={`${item.srcSm} 440w, ${item.src} 800w`}
              sizes={`${width}px`}
              alt={item.alt}
              width={440}
              height={660}
              draggable={false}
              loading={i < 2 ? 'eager' : 'lazy'}
              decoding="async"
            />
            <figcaption>
              <span className="hs-col">{item.collection}</span>
              <span className="hs-code">{item.code}</span>
            </figcaption>
          </figure>
        </Card>
      ))}
    </CardSwap>
  );
}
