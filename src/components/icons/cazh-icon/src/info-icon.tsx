import * as React from 'react'
import { SVGProps } from 'react'
const InfoIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} fill="none" {...props}>
    <g clipPath="url(#a)">
      <path
        fill="#667680"
        d="M12.18 8.4c0-1.008.812-1.82 1.82-1.82s1.82.812 1.82 1.82-.812 1.82-1.82 1.82a1.816 1.816 0 0 1-1.82-1.82ZM0 14C0 6.286 6.286 0 14 0s14 6.286 14 14-6.286 14-14 14S0 21.714 0 14Zm2.8 0c0 6.174 5.026 11.2 11.2 11.2 6.174 0 11.2-5.026 11.2-11.2 0-6.174-5.026-11.2-11.2-11.2C7.826 2.8 2.8 7.826 2.8 14Zm9.8 7h2.8v-8.4h-2.8V21Z"
      />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h28v28H0z" />
      </clipPath>
    </defs>
  </svg>
)
export default InfoIcon
