import { JSX, SVGProps } from 'react';

const LockIcon = (props: SVGProps<SVGSVGElement>): JSX.Element => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_130_7566)">
      <path
        d="M22.4 11.2V8.4C22.4 3.766 18.636 0 14 0 9.368 0 5.6 3.766 5.6 8.4v2.8c-1.54 0-2.8 1.26-2.8 2.8v8.4c0 3.094 2.507 5.6 5.6 5.6h11.2c3.095 0 5.6-2.506 5.6-5.6V14c0-1.54-1.26-2.8-2.8-2.8zm-14-2.8c0-3.094 2.507-5.6 5.6-5.6 3.095 0 5.6 2.506 5.6 5.6v2.8H8.4V8.4zm14 14c0 1.54-1.26 2.8-2.8 2.8H8.4c-1.54 0-2.8-1.26-2.8-2.8V14h16.8v8.4zm-10.5-2.8c0-1.162.939-2.1 2.1-2.1 1.163 0 2.1.938 2.1 2.1 0 1.162-.937 2.1-2.1 2.1-1.161 0-2.1-.938-2.1-2.1z"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip0_130_7566">
        <path fill="currentColor" d="M0 0H28V28H0z" />
      </clipPath>
    </defs>
  </svg>
);

export default LockIcon;
