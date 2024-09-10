import React, { SVGProps } from 'react'

const ShieldDoneIcon = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg width={33} height={40} viewBox="0 0 33 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        clipRule="evenodd"
        d="M30.23 5.749a2.177 2.177 0 011.458 2.056v13.546c0 3.786-1.376 7.4-3.806 10.2-1.222 1.41-2.768 2.508-4.41 3.396l-7.116 3.844-7.128-3.846c-1.644-.888-3.192-1.984-4.416-3.396A15.566 15.566 0 011 21.343V7.805c0-.926.584-1.75 1.458-2.056l13.164-4.626a2.18 2.18 0 011.444 0L30.23 5.749z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        opacity={0.4}
        d="M11.145 19.337l3.784 3.786 7.796-7.796"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default ShieldDoneIcon
