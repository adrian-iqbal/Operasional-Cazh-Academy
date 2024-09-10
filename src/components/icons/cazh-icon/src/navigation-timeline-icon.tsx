import * as React from 'react'
import { SVGProps } from 'react'
const SvgComponent = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" {...props}>
    <g clipPath="url(#a)">
      <path
        fill="#667680"
        d="M13.086 5.371v-3.2c0-.88-.72-1.6-1.6-1.6h-9.6c-.88 0-1.6.72-1.6 1.6v3.2c0 .88.72 1.6 1.6 1.6h9.6c.88 0 1.6-.72 1.6-1.6Zm-11.2-3.2h9.6v3.2h-9.6v-3.2Zm12.8 6.4h-9.6c-.88 0-1.6.72-1.6 1.6v3.2c0 .88.72 1.6 1.6 1.6h9.6c.88 0 1.6-.72 1.6-1.6v-3.2c0-.88-.72-1.6-1.6-1.6Zm-9.6 4.8v-3.2h9.6v3.2h-9.6Z"
      />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h16v16H0z" />
      </clipPath>
    </defs>
  </svg>
)
export default SvgComponent
