import { JSX, SVGProps } from 'react';

function LinkedinBoxLineIcon(props: SVGProps<SVGSVGElement>): JSX.Element {
  return (
    <svg
      width={50}
      height={50}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_2780_63628)">
        <path
          d="M8.333 6.25h33.334a2.083 2.083 0 012.083 2.083v33.334a2.083 2.083 0 01-2.083 2.083H8.333a2.083 2.083 0 01-2.083-2.083V8.333A2.083 2.083 0 018.333 6.25zm2.084 4.167v29.166h29.166V10.417H10.417zm5.208 8.333a3.125 3.125 0 110-6.25 3.125 3.125 0 010 6.25zm-2.083 2.083h4.166v15.625h-4.166V20.833zM25 21.73c1.217-1.177 2.637-1.937 4.167-1.937 4.314 0 7.291 3.498 7.291 7.812v8.854h-4.166v-8.854a3.645 3.645 0 10-7.292 0v8.854h-4.167V20.833H25v.896z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_2780_63628">
          <path fill="currentColor" d="M0 0H50V50H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default LinkedinBoxLineIcon;
