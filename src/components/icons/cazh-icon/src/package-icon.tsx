import * as React from 'react'
import { SVGProps } from 'react'
const PackageIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 28 28" fill="none" {...props}>
    <path
      fill={'currentColor'}
      d="m25.144 5.908-9.8-5.362a2.78 2.78 0 0 0-2.688 0l-9.8 5.362A2.794 2.794 0 0 0 1.4 8.358v11.284c0 1.022.56 1.96 1.456 2.45l9.8 5.362c.42.238.882.35 1.344.35.462 0 .924-.112 1.344-.35l9.8-5.362a2.794 2.794 0 0 0 1.456-2.45V8.358c0-1.022-.56-1.96-1.456-2.45ZM14 2.996 22.596 7.7 14 12.404 5.404 7.7 14 2.996Zm-9.8 7.238 8.4 4.606v9.408l-8.4-4.606v-9.408Zm11.2 14.014V14.84l8.4-4.606v9.408l-8.4 4.606Z"
    />
  </svg>
)
export default PackageIcon
