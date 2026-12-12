import React, { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
    children: ReactNode,
    className?: string,
    id?: string
}

function Section({ children, className = '', id }: Props) {
    return (
        <section
            id={id}
            className={cn(
                "py-20 md:py-13 md:pt-24",
                className
            )}
        >
            {children}
        </section>
    )
}


export default Section
