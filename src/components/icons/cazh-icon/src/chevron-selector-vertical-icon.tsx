import { JSX, SVGProps } from 'react';

const ChevronSelectorVerticalIcon = (
  props: SVGProps<SVGSVGElement>,
): JSX.Element => {
  return (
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
        d="M11.293 3.293a1 1 0 011.414 0l5 5a1 1 0 01-1.414 1.414L12 5.414 7.707 9.707a1 1 0 01-1.414-1.414l5-5zm-5 11a1 1 0 011.414 0L12 18.586l4.293-4.293a1 1 0 011.414 1.414l-5 5a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414z"
        fill="currentColor"
      />
    </svg>
  );
};

export default ChevronSelectorVerticalIcon;
