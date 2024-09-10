import { JSX, SVGProps } from 'react';

const HeadphoneIcon = (props: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10v6.5a3.5 3.5 0 11-7 0v-2a3.5 3.5 0 015-3.163V12a8 8 0 10-16 0v1.337A3.5 3.5 0 019 16.5v2a3.5 3.5 0 11-7 0V12zm2 6.5a1.5 1.5 0 003 0v-2a1.5 1.5 0 00-3 0v2zm16-2a1.5 1.5 0 00-3 0v2a1.5 1.5 0 003 0v-2z"
      fill="currentColor"
    />
  </svg>
);
export default HeadphoneIcon;
