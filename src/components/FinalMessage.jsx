import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

function FinalMessage() {
    return (
        <section
            id="final"
            className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-32"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/5 blur-[140px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1 }}
                className="relative z-10 max-w-2xl text-center"
            >
                <Sparkles
                    size={20}
                    className="mx-auto mb-8 text-rose-400"
                />

                <p className="text-xs uppercase tracking-[0.5em] text-rose-300/60">
                    Before you go
                </p>

                <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-6xl">
                    That's all I wanted
                    <br />
                    you to know.
                </h2>

                <div className="mx-auto mt-10 max-w-xl space-y-6 text-base leading-8 text-white/40 sm:text-lg">

                    <p>
                        I don't know where this feeling will take me,
                        or what you might think after seeing this.
                    </p>

                    <p>
                        But I'm glad I was honest with you.
                    </p>

                    <p className="text-white/60">
                        Whatever your feelings are,
                        I will respect them.
                    </p>

                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 0.7 }}
                    className="mt-12"
                >
                    <Heart
                        size={30}
                        className="mx-auto fill-rose-500 text-rose-500"
                    />
                </motion.div>

                <p className="mt-8 text-sm uppercase tracking-[0.35em] text-white/20">
                    Made especially for Ammuuu
                </p>

            </motion.div>
        </section>
    );
}

export default FinalMessage;