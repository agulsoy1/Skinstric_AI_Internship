import localFont from "next/font/local"

export const roobert = localFont({
    src: [
        {
            path: "./Roobert TRIAL.woff2",
            weight: "400",
            style: "normal",
            
        },
        {
            path: "./Roobert TRIAL Light.woff2",
            weight: "300",
            style: "normal",
            
        },
        {
            path: "./Roobert TRIAL Medium.woff2",
            weight: "500",
            style: "normal",
            
        },
        {
            path: "./Roobert TRIAL SemiBold.woff2",
            weight: "600",
            style: "normal",

        },
        {
            path: "./Roobert TRIAL Heavy.woff2",
            weight: "700",
            style: "normal",

        },
    ],
    variable: "--roobert"
})