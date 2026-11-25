import * as React from "react";

/** The QR code is a static file (public/qr): its thousands of shapes stay out of the JS bundle. */
const Steam2Qr = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img
        src='/qr/steam2.svg'
        alt=''
        width={220}
        height={220}
        loading='lazy'
        decoding='async'
        {...props}
    />
);
export default Steam2Qr;
