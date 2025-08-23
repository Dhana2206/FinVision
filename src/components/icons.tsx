import type { SVGProps } from "react"

export const Icons = {
  google: (props: SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>Google</title>
      <path
        fill="currentColor"
        d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 2.04-4.82 2.04-5.82 0-9.6-4.82-9.6-9.6s3.78-9.6 9.6-9.6c2.53 0 4.46.93 6.17 2.4l-2.65 2.65c-.93-.93-2.2-2.04-3.52-2.04-3.52 0-6.23 2.95-6.23 6.55s2.7 6.55 6.23 6.55c2.87 0 4.54-1.93 4.82-4.55h-4.82z"
      />
    </svg>
  ),
};
