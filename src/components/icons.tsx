import type { SVGProps } from "react";

export const LogoIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    {...props}
  >
    <rect width="256" height="256" fill="none" />
    <path
      d="M208,88H152a8,8,0,0,1-8-8V24a8,8,0,0,0-8-8H72A16,16,0,0,0,56,32V224a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V96A8,8,0,0,0,208,88Z"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="16"
    />
    <polyline
      points="144 24 144 80 200 80"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="16"
    />
  </svg>
);

export function BitcoinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M11.767 19.089c4.917-2.33 7.09-7.575 4.76-12.493-2.33-4.917-7.575-7.09-12.493-4.76s-7.09 7.575-4.76 12.493a8.89 8.89 0 0 0 5.44 4.5" />
      <path d="M8 6h5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H8" />
      <path d="M9 10h4" />
      <path d="M9 14h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2" />
      <path d="M12 18v2" />
      <path d="M12 4v2" />
    </svg>
  )
}

export function EthereumIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m12 12 4 1 4-1-4-4Z" />
      <path d="M4 13h16" />
      <path d="m12 12-4-1-4 1 4 4Z" />
      <path d="m12 5-4 1-4-1 4-4Z" />
      <path d="m12 5 4 1 4-1-4-4Z" />
      <path d="m12 20 4-1 4 1-4 4Z" />
      <path d="m12 20-4-1-4 1 4 4Z" />
    </svg>
  )
}

export function AppleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
      <path d="M10 2c1 .5 2 2 2 5" />
    </svg>
  )
}

export function TeslaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M13 3H7v11h11V8" />
      <path d="m18.5 3-5 5" />
      <path d="M8 12h8" />
      <path d="M11 21h-1a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1" />
    </svg>
  )
}
