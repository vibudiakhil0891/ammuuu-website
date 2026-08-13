import { motion } from "framer-motion";
import { Heart } from "lucide-react";

function Confession() {
    return (
        <section
            id="confession"
            className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-32"
        >
            {/* Glow */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.15, 0.3, 0.15],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-600/10 blur-[150px]"
            />

            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1 }}
                className="relative z-10 max-w-3xl text-center"
            >
                <Heart
                    size={24}
                    className="mx-auto mb-8 fill-rose-500 text-rose-500"
                />

                <p className="text-xs uppercase tracking-[0.5em] text-rose-300/60">
                    There is one thing
                </p>

                <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-6xl">
                    I've been wanting
                    <br />
                    to tell you.
                </h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="mt-14"
                >
                    <p className="text-lg leading-8 text-white/50 sm:text-xl">
                        Ammuuu...
                    </p>

                    <p className="mt-8 text-3xl font-medium leading-tight sm:text-5xl">
                        I love you.
                        <span className="text-rose-400"> ❤️</span>
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="mx-auto mt-12 max-w-2xl"
                >
                    <p className="leading-8 text-white/40">
                        I don't know what you feel, and I don't want
                        this to make you uncomfortable.
                    </p>

                    <p className="mt-5 leading-8 text-white/40">
                        I just didn't want to keep something this
                        important hidden forever.
                    </p>

                    <p className="mt-8 text-white/70">
                        You don't owe me an answer.
                    </p>

                    <p className="mt-2 text-white/40">
                        I just wanted you to know.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
}

export default Confession;