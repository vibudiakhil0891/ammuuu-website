import { motion } from "framer-motion";
import { Heart, Sparkles, Smile } from "lucide-react";

const reasons = [
    {
        icon: Smile,
        title: "Your Smile",
        text: "There is something about your smile that can make an ordinary moment feel a little better.",
    },
    {
        icon: Sparkles,
        title: "The Little Things",
        text: "Sometimes it's the smallest things you do that stay in my mind longer than you probably realize.",
    },
    {
        icon: Heart,
        title: "Just You",
        text: "I can't point to one perfect reason. Somewhere along the way, I simply started caring about you a lot.",
    },
];

function WhyYou() {
    return (
        <section
            id="why-you"
            className="relative px-6 py-32"
        >
            <div className="mx-auto max-w-6xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16 text-center"
                >
                    <Heart
                        size={22}
                        className="mx-auto mb-5 fill-rose-500 text-rose-500"
                    />

                    <p className="text-xs uppercase tracking-[0.5em] text-rose-300/60">
                        I tried to explain it
                    </p>

                    <h2 className="mt-4 text-4xl font-semibold sm:text-6xl">
                        Why Ammuuu?
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl leading-7 text-white/40">
                        I don't think I can explain everything.
                        <br />
                        But these are a few things I notice about you.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="grid gap-6 md:grid-cols-3">

                    {reasons.map((reason, index) => {
                        const Icon = reason.icon;

                        return (
                            <motion.div
                                key={reason.title}
                                initial={{
                                    opacity: 0,
                                    y: 50,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.15,
                                }}
                                whileHover={{
                                    y: -8,
                                }}
                                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition duration-300 hover:border-rose-400/20"
                            >

                                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/10 bg-rose-500/10">
                                    <Icon
                                        size={21}
                                        className="text-rose-400 transition group-hover:scale-110"
                                    />
                                </div>

                                <h3 className="text-xl font-medium">
                                    {reason.title}
                                </h3>

                                <p className="mt-4 leading-7 text-white/40">
                                    {reason.text}
                                </p>

                            </motion.div>
                        );
                    })}

                </div>

                {/* Bottom message */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mx-auto mt-16 max-w-2xl text-center"
                >
                    <p className="text-lg leading-8 text-white/40">
                        Maybe that's the difficult part...
                    </p>

                    <p className="mt-4 text-xl leading-9 text-white">
                        I don't have one perfect reason.
                        <br />
                        I just know that
                        <span className="text-rose-400">
                            {" "}you became special to me.
                        </span>
                    </p>
                </motion.div>

            </div>
        </section>
    );
}

export default WhyYou;