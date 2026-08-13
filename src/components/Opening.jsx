import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";

function Opening({ onOpen }) {
    return (
        <motion.section
            key="opening"
            exit={{
                opacity: 0,
                scale: 1.08,
                filter: "blur(15px)",
            }}
            transition={{ duration: 1.2 }}
            className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
        >
            {/* Background */}
            <div className="pointer-events-none fixed inset-0">
                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-rose-600/10 blur-[150px]"
                />

                <div className="absolute -left-40 top-20 h-[350px] w-[350px] rounded-full bg-pink-500/10 blur-[130px]" />

                <div className="absolute -right-40 bottom-10 h-[350px] w-[350px] rounded-full bg-purple-500/10 blur-[130px]" />
            </div>

            {/* Floating hearts */}
            {[...Array(8)].map((_, index) => (
                <motion.div
                    key={index}
                    initial={{
                        opacity: 0,
                        y: 40,
                        x: Math.random() * 100 - 50,
                    }}
                    animate={{
                        opacity: [0, 0.5, 0],
                        y: -250,
                    }}
                    transition={{
                        duration: 5 + index,
                        repeat: Infinity,
                        delay: index * 0.8,
                        ease: "easeOut",
                    }}
                    className="pointer-events-none absolute bottom-0 left-1/2 text-rose-500/30"
                >
                    <Heart
                        size={12 + index * 2}
                        fill="currentColor"
                    />
                </motion.div>
            ))}

            {/* Content */}
            <div className="relative z-10 max-w-3xl text-center">

                {/* Heart */}
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        duration: 1,
                        ease: "backOut",
                    }}
                    className="mb-8 flex justify-center"
                >
                    <motion.div
                        animate={{
                            scale: [1, 1.08, 1],
                            boxShadow: [
                                "0 0 0px rgba(244,63,94,0)",
                                "0 0 40px rgba(244,63,94,0.25)",
                                "0 0 0px rgba(244,63,94,0)",
                            ],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                        }}
                        className="flex h-20 w-20 items-center justify-center rounded-full border border-rose-400/20 bg-rose-500/10 backdrop-blur-xl"
                    >
                        <Heart
                            size={32}
                            className="fill-rose-500 text-rose-500"
                        />
                    </motion.div>
                </motion.div>

                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mb-5 text-xs uppercase tracking-[0.5em] text-rose-300/70"
                >
                    Just for you
                </motion.p>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.9,
                        duration: 0.9,
                    }}
                    className="text-5xl font-semibold tracking-tight sm:text-7xl"
                >
                    I made something...
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                    className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/50 sm:text-lg"
                >
                    Not because I had to.
                    <br />
                    Because you're worth making something special for.
                </motion.p>

                {/* Button */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.2 }}
                    onClick={onOpen}
                    whileHover={{
                        scale: 1.05,
                        boxShadow:
                            "0 0 35px rgba(244,63,94,0.2)",
                    }}
                    whileTap={{ scale: 0.96 }}
                    className="group mt-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm font-medium backdrop-blur-xl transition hover:border-rose-400/30 hover:bg-rose-500/10"
                >
                    Open my heart

                    <ArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </motion.button>

            </div>

            {/* Footer */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.8 }}
                className="absolute bottom-8 text-[10px] uppercase tracking-[0.4em] text-white/20"
            >
                Made with love
            </motion.p>

        </motion.section>
    );
}

export default Opening;