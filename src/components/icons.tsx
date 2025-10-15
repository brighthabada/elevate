import type { SVGProps } from "react";

export const LogoIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

export const BitcoinIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none"
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
    >
        <path d="M15 6.31V3.5a1.5 1.5 0 0 0-3 0v2.81M15 17.69v2.81a1.5 1.5 0 0 1-3 0v-2.81M10.5 12h3M5.99 9.69l1.42-1.42M16.59 15.73l1.42-1.42M5.99 14.31l1.42 1.42M16.59 8.27l1.42 1.42"/>
        <circle cx="12" cy="12" r="7.5"/>
    </svg>
  );

export const EthereumIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
    >
        <path d="M12 2l6 6-6 6-6-6z"/>
        <path d="M12 14l6 6-6 6-6-6z"/>
    </svg>
);

export const AppleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15.23 6.27A6.5 6.5 0 0 0 9.5 3a6.5 6.5 0 0 0-4.73 11.27A6.5 6.5 0 0 0 9.5 21a6.5 6.5 0 0 0 6.27-4.73" />
    <path d="M9.5 3a2.5 2.5 0 0 1 2.5 2.5" />
  </svg>
);

export const TeslaIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
    >
        <path d="M12 4.5v15M17 6H7l5-4 5 4zM17 18H7"/>
    </svg>
  );
