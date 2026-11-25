import * as React from "react";

const CodeSVG = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        width={77}
        height={75}
        viewBox='0 0 77 75'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        {...props}
    >
        <g filter='url(#filter0_f_40_123)'>
            <path
                d='M47.7548 16.4833C48.2288 14.8238 47.2682 13.0942 45.6085 12.6201C43.9491 12.1459 42.2195 13.1068 41.7454 14.7663L29.2453 58.5163C28.7712 60.1757 29.7321 61.9054 31.3916 62.3795C33.051 62.8538 34.7807 61.8929 35.2548 60.2332L47.7548 16.4833Z'
                fill='currentColor'
            />
            <path
                d='M19.1222 23.1214C20.1598 24.5005 19.8829 26.4597 18.5038 27.4973L8.52792 35.0029C6.86635 36.2533 6.86632 38.747 8.52792 39.9973L18.5038 47.5029C19.8829 48.5408 20.1598 50.4998 19.1222 51.8789C18.0845 53.2583 16.1254 53.5348 14.7462 52.4973L4.77032 44.9917C-0.214442 41.2411 -0.214461 33.7592 4.77029 30.0088L14.7462 22.503C16.1254 21.4654 18.0845 21.7422 19.1222 23.1214Z'
                fill='currentColor'
            />
            <path
                d='M57.8779 51.8789C56.8404 50.4998 57.1173 48.5408 58.4964 47.5029L68.4723 39.9973C70.1339 38.747 70.1339 36.2533 68.4723 35.0029L58.4964 27.4973C57.1173 26.4597 56.8404 24.5005 57.8779 23.1214C58.9157 21.7422 60.8748 21.4654 62.2539 22.503L72.2298 30.0088C77.2145 33.7592 77.2145 41.2411 72.2298 44.9917L62.2539 52.4973C60.8748 53.5348 58.9157 53.2583 57.8779 51.8789Z'
                fill='currentColor'
            />
        </g>
        <defs>
            <filter
                id='filter0_f_40_123'
                x={0}
                y={-1}
                width={77}
                height={77}
                filterUnits='userSpaceOnUse'
                colorInterpolationFilters='sRGB'
            >
                <feFlood floodOpacity={0} result='BackgroundImageFix' />
                <feBlend
                    mode='normal'
                    in='SourceGraphic'
                    in2='BackgroundImageFix'
                    result='shape'
                />
                <feGaussianBlur
                    stdDeviation={0.5}
                    result='effect1_foregroundBlur_40_123'
                />
            </filter>
        </defs>
    </svg>
);

export default CodeSVG;
