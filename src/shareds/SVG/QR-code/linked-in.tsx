import * as React from "react";

/** A decorative code for the inactive card: its columns are shuffled, so it opens nothing. */
const LinkedInQr = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img
        src='/qr/linked-in.svg'
        alt=''
        width={220}
        height={220}
        loading='lazy'
        decoding='async'
        {...props}
    />
);
export default LinkedInQr;
