import React from 'react'

function HeroMainBg() {
    return (
        <svg className='absolute' width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern
                    id="bio-wave-pattern"
                    x="0"
                    y="0"
                    width="120"
                    height="120"
                    patternUnits="userSpaceOnUse"
                >
                    <path
                        d="M0 60 C30 30, 90 90, 120 60"
                        stroke="#F1F3F5"
                        strokeWidth="0.4"
                        fill="none"
                        strokeOpacity="0.08"
                    />
                    <path
                        d="M0 70 C30 40, 90 100, 120 70"
                        stroke="#F1F3F5"
                        strokeWidth="0.4"
                        fill="none"
                        strokeOpacity="0.08"
                    />
                    <path
                        d="M0 50 C30 20, 90 80, 120 50"
                        stroke="#F1F3F5"
                        strokeWidth="0.4"
                        fill="none"
                        strokeOpacity="0.08"
                    />
                    <path
                        d="M120 0 L0 120 M100 0 L0 100 M80 0 L0 80 M60 0 L0 60 M40 0 L0 40 M20 0 L0 20"
                        stroke="#FFFFFF"
                        strokeWidth="0.3"
                        fill="none"
                        strokeOpacity="0.05"
                    />
                    <circle cx="60" cy="60" r="4" stroke="#00C2FF" strokeWidth="0.5" fill="none" strokeOpacity="0.15" />
                    <circle cx="60" cy="60" r="1.5" className="fill-primary" fillOpacity="0.1" />
                    <circle cx="20" cy="20" r="3" stroke="#FFFFFF" strokeWidth="0.3" fill="none" strokeOpacity="0.1" />
                    <circle cx="20" cy="20" r="1" fill="#FFFFFF" fillOpacity="0.08" />
                    <circle cx="100" cy="100" r="3" stroke="#FFFFFF" strokeWidth="0.3" fill="none" strokeOpacity="0.1" />
                    <circle cx="100" cy="100" r="1" fill="#FFFFFF" fillOpacity="0.08" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#bio-wave-pattern)" />
        </svg>
    )
}

export default HeroMainBg
