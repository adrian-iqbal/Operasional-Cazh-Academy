import * as React from 'react'
import { SVGProps } from 'react'
const SvgComponent = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="none" {...props}>
    <g clipPath="url(#a)">
      <path
        fill="#667680"
        d="M4 8.8h1.6V12H4V8.8ZM7.2 12h1.6V5.6H7.2V12Zm3.2-4.8V12H12V7.2h-1.6Zm4.8-2.872V14.4c0 .88-.72 1.6-1.6 1.6H2.4c-.88 0-1.6-.72-1.6-1.6V1.6C.8.72 1.52 0 2.4 0h8.472c.424 0 .832.168 1.128.472L14.728 3.2c.304.304.472.704.472 1.128ZM11.2 4h2.072L11.2 1.928V4Zm2.4 10.4V5.6h-2.4c-.88 0-1.6-.72-1.6-1.6V1.6H2.4v12.8h11.2Z"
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
