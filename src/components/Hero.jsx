import { motion } from "framer-motion";
import { Heart, ChevronDown } from "lucide-react";

function Hero() {
    return (
        <section
            className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black"
        >
            {/* Full-screen background photo */}
            <motion.div
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 2,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute inset-0"
            >
                <img
                    src="/photos/img1.jpg"
                    alt="Ammuuu"
                    className="h-full w-full object-cover"
                />
            </motion.div>

            {/* Dark cinematic overlay */}
            <div className="absolute inset-0 bg-black/45" />

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />

            {/* Soft rose glow */}
            <motion.div
                animate={{
                    opacity: [0.15, 0.3, 0.15],
                    scale: [1, 1.15, 1],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/20 blur-[150px]"
            />

            {/* Main content */}
            <div className="relative z-10 px-6 text-center">

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 1,
                        duration: 1,
                    }}
                    className="text-xs uppercase tracking-[0.7em] text-white/60"
                >
                    For someone special
                </motion.p>

                <motion.h1
                    initial={{
                        opacity: 0,
                        y: 40,
                        scale: 0.95,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                    }}
                    transition={{
                        delay: 1.4,
                        duration: 1.2,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mt-6 text-6xl font-light tracking-wide text-white sm:text-8xl"
                >
                    Ammuuu
                    <span className="text-rose-400">.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                        delay: 2.2,
                        duration: 1,
                    }}
                    className="mx-auto mt-8 max-w-md text-base leading-8 text-white/60 sm:text-lg"
                >
                    I don't know if you realize
                    <br />
                    how special you are to me.
                </motion.p>

                {/* Heart */}
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                    }}
                    transition={{
                        delay: 2.8,
                        duration: 0.8,
                    }}
                    className="mt-10"
                >
                    <motion.div
                        animate={{
                            scale: [1, 1.15, 1],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                        }}
                    >
                        <Heart
                            size={25}
                            className="mx-auto fill-rose-500 text-rose-500"
                        />
                    </motion.div>
                </motion.div>

            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.5 }}
                className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{
                        duration: 1.8,
                        repeat: Infinity,
                    }}
                    className="flex flex-col items-center gap-3 text-white/40"
                >
                    <span className="text-[9px] uppercase tracking-[0.5em]">
                        Keep going
                    </span>

                    <ChevronDown size={16} />
                </motion.div>
            </motion.div>

        </section>
    );
}

export default Hero;