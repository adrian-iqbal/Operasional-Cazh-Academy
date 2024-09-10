import { JSX, SVGProps } from 'react';

const ArrowUpIcon = (props: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 28 28"
    {...props}
  >
    <path
      fill="currentColor"
      d="M5.09 16.762l1.909 1.909 7-7 7 7 1.91-1.91-7.637-7.636a1.8 1.8 0 00-2.545 0L5.09 16.762z"
    ></path>
  </svg>
);
export default ArrowUpIcon;
