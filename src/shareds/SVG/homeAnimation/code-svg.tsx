import * as React from "react";
const CodeSvg = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        width={185}
        height={76}
        viewBox='0 0 185 76'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        xmlnsXlink='http://www.w3.org/1999/xlink'
        {...props}
    >
        <rect
            x={1.5}
            y={1.5}
            width={182}
            height={73}
            rx={12.5}
            fill='url(#pattern0_47_43)'
            fillOpacity={0.9}
            stroke='currentColor'
            strokeWidth={3}
        />
        <defs>
            <pattern
                id='pattern0_47_43'
                patternContentUnits='objectBoundingBox'
                width={1}
                height={1}
            >
                <use
                    xlinkHref='#image0_47_43'
                    transform='matrix(0.00078125 0 0 0.00190173 0 -0.184622)'
                />
            </pattern>
            <image
                id='image0_47_43'
                width={1280}
                height={720}
                preserveAspectRatio='none'
                xlinkHref='/images/code-matrix.webp'
            />
        </defs>
    </svg>
);
export default CodeSvg;
