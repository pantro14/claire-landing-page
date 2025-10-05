import type { SVGProps } from 'react';
import Image from 'next/image';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="104" height="28" viewBox="0 0 104 28" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <text x="0" y="22" fontSize="24" fontWeight="bold" fill="#4C67EC">
        Clair-E
      </text>
    </svg>
  );
}
