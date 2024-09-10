import { JSX, SVGProps } from 'react';

function FacebookBoxLineIcon(props: SVGProps<SVGSVGElement>): JSX.Element {
  return (
    <svg
      width={50}
      height={50}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_2780_63625)">
        <path
          d="M29.167 39.583h10.416V10.417H10.417v29.166H25V29.167h-4.167V25H25v-3.446c0-2.785.292-3.796.833-4.814a5.68 5.68 0 012.367-2.365c.796-.427 1.785-.683 3.515-.794.685-.043 1.573.01 2.662.167v3.958h-1.044c-1.91 0-2.7.09-3.17.342-.281.144-.51.373-.655.654-.25.47-.341.938-.341 2.85V25h5.208l-1.042 4.167h-4.166v10.416zM8.333 6.25h33.334a2.083 2.083 0 012.083 2.083v33.334a2.083 2.083 0 01-2.083 2.083H8.333a2.083 2.083 0 01-2.083-2.083V8.333A2.083 2.083 0 018.333 6.25z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_2780_63625">
          <path fill="currentColor" d="M0 0H50V50H0z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default FacebookBoxLineIcon;
