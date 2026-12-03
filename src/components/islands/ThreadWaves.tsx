// Fine flowing lines behind the hero, like threads in sheer chiffon. React Bits Waves.
import Waves from '../reactbits/Waves';

export default function ThreadWaves() {
  return (
    <Waves
      lineColor="#b50883"
      backgroundColor="transparent"
      lightMode
      spacing={14}
      lineWidth={1}
      amplitude={38}
      rotation={-12}
      speed={0.45}
      twist={0.8}
      opacity={0.22}
      fade={0.35}
      mouseInteraction
      mouseStrength={0.6}
      clickRipple={false}
    />
  );
}
