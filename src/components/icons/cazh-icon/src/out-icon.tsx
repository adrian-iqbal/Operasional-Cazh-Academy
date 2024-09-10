import { JSX, SVGProps } from 'react';

const OutIcon = (props: SVGProps<SVGSVGElement>): JSX.Element => {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M14.474 7.527l-4-4-.94.94 2.86 2.86h-7.06V8.66h7.06l-2.86 2.86.94.94 4-4c.26-.26.26-.68 0-.94v.007z"
        fill="currentColor"
      />
      <path
        d="M2.667 2.667h4V1.333h-4c-.733 0-1.333.6-1.333 1.334v10.666c0 .734.6 1.334 1.333 1.334h4v-1.334h-4V2.667z"
        fill="currentColor"
      />
    </svg>
  );
};

export default OutIcon;
