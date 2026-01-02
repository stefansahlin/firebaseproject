import type { SVGProps } from "react";

export function ProjectForgeLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1.5em"
      height="1.5em"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        d="M168 88h32a8 8 0 0 1 8 8v32m-8 72v32a8 8 0 0 1-8 8h-32m-72 8h-32a8 8 0 0 1-8-8v-32m8-72V56a8 8 0 0 1 8-8h32"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M160 32 96 224"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}
