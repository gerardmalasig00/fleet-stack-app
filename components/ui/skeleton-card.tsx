"use client"
import { ComponentProps } from 'react'
import { Skeleton } from './skeleton'
import { cn } from '@/lib/utils'



const SkeletonCard = ({ className, ...props }: ComponentProps<typeof Skeleton>) => {
    return <Skeleton {...props} className={cn("w-full h-full min-h-[180px] rounded-lg", className)} />
}

export default SkeletonCard