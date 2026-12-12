import React, { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
    children: ReactNode,
    className?: string,
    id?: string
}

function Container({ children, className = '', id }: Props) {
    return (
        <div
            id={id}
            className={cn(
                "px-4 max-w-7xl",
                className
            )}
        >
            {children}
        </div>
    )
}


export default Container
