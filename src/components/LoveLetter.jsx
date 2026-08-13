import { motion } from "framer-motion";
import { Heart } from "lucide-react";

function LoveLetter() {
    return (
        <section
            id="letter"
            className="relative flex min-h-screen items-center justify-center px-6 py-32"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/5 blur-[150px]" />

            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1 }}
                className="relative z-10 w-full max-w-3xl"
            >
                {/* Heading */}
                <div className="mb-12 text-center">

                    <Heart
                        size={22}
                        className="mx-auto mb-5 fill-rose-500 text-rose-500"
                    />

                    <p className="text-xs uppercase tracking-[0.5em] text-rose-300/60">
                        A few words from me
                    </p>

                    <h2 className="mt-4 text-4xl font-semibold sm:text-6xl">
                        For You
                    </h2>

                </div>

                {/* Letter */}
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur-xl sm:p-12">

                    <div className="space-y-6 text-base leading-8 text-white/60 sm:text-lg">

                        <p>
                            Hey Ammuuu,
                        </p>

                        <p>
                            I don't always know how to put everything
                            I feel into words.
                        </p>

                        <p>
                            So instead, I decided to build something
                            for you.
                        </p>

                        <p>
                            Maybe it's a little unusual.
                            Maybe it's even a little crazy.
                            But I wanted to create something that
                            could tell you what I sometimes struggle
                            to say.
                        </p>

                        <p>
                            Somewhere along the way, you became
                            someone really special to me.
                        </p>

                        <p>
                            Your smile, your presence, the little
                            conversations we have — somehow,
                            those simple things started meaning
                            a lot to me.
                        </p>

                        <p className="text-white">
                            I don't know what you feel.
                            <br />
                            And I don't want to put any pressure
                            on you.
                        </p>

                        <p>
                            I just wanted you to know that
                            <span className="text-rose-400">
                                {" "}I genuinely care about you.
                            </span>
                        </p>

                        {/* Closing */}
                        <div className="pt-8">

                            <div className="mb-6 h-px bg-white/10" />

                            <p className="text-white/50">
                                I made this because sometimes,
                                the things we can't say out loud
                                deserve a little space to exist.
                            </p>

                            <p className="mt-6 text-white">
                                — From someone who cares about you ❤️
                            </p>

                        </div>

                    </div>

                </div>

            </motion.div>
        </section>
    );
}

export default LoveLetter;