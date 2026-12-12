"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroImg({ src }: { src: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full aspect-[4/5] max-w-[350px] sm:max-w-[450px] mx-auto group z-20"
        >
            <div className="absolute inset-0 bg-primary/20 rounded-[2rem] sm:rounded-[3rem] blur-3xl group-hover:bg-primary/30 transition-colors duration-700" />
            <div className="relative h-full w-full rounded-[1.75rem] sm:rounded-[2.5rem]">
                <Image
                    src={src}
                    alt="Hero Doctor Image"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 450px"
                    onError={(e) => {
                        // Fallback for image not found
                        const target = e.target as HTMLImageElement;
                        target.style.backgroundColor = '#f1f5f9';
                    }}
                />
            </div>
        </motion.div>
    );
}
