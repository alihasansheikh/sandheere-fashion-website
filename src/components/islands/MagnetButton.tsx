// Wraps a call-to-action so it leans gently toward the pointer. React Bits Magnet.
import type { ReactNode } from 'react';
import Magnet from '../reactbits/Magnet';

export default function MagnetButton({ children }: { children?: ReactNode }) {
  return (
    <Magnet padding={60} magnetStrength={4} maxOffset={14} wrapperClassName="magnet-wrap">
      {children}
    </Magnet>
  );
}
