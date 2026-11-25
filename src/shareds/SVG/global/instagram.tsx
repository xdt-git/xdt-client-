import * as React from "react";

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        width={64}
        height={64}
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth={2}
        xmlns='http://www.w3.org/2000/svg'
        {...props}
    >
        <rect x='3' y='3' width='18' height='18' rx='5' />
        <circle cx='12' cy='12' r='4.2' />
        <circle cx='17.3' cy='6.7' r='1' fill='currentColor' stroke='none' />
    </svg>
);
export default Instagram;
