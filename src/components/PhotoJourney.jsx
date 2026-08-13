import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const photos = [
    {
        image: "/photos/img2.jpg",
        title: "Some moments...",
        text: "are beautiful without even trying.",
    },
    {
        image: "/photos/img3.jpg",
        title: "And somehow...",
        text: "you became one of those moments for me.",
    },
];

function PhotoJourney() {
    return (
        <section className="bg-black">

            {photos.map((photo, index) => (
                <div
                    key={photo.image}
                    className="relative h-screen overflow-hidden"
                >

                    {/* PHOTO */}
                    <motion.img
                        src={photo.image}
                        alt="Ammuuu"
                        initial={{
                            scale: 1.2,
                            opacity: 0,
                        }}
                        whileInView={{
                            scale: 1,
                            opacity: 1,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.4,
                        }}
                        transition={{
                            duration: 1.8,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    {/* DARK OVERLAY */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 bg-black/45"
                    />

                    {/* CINEMATIC GRADIENT */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90" />

                    {/* TEXT */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 80,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.45,
                        }}
                        transition={{
                            duration: 1.2,
                            delay: 0.4,
                        }}
                        className="absolute bottom-24 left-1/2 z-10 w-full max-w-3xl -translate-x-1/2 px-6 text-center"
                    >

                        <p className="mb-5 text-[10px] uppercase tracking-[0.6em] text-rose-300/70">
                            0{index + 1}
                        </p>

                        <h2 className="text-4xl font-light text-white sm:text-6xl">
                            {photo.title}
                        </h2>

                        <p className="mt-4 text-lg text-white/60 sm:text-xl">
                            {photo.text}
                        </p>

                        <Heart
                            size={20}
                            className="mx-auto mt-8 fill-rose-500 text-rose-500"
                        />

                    </motion.div>

                    {/* SCROLL LINE */}
                    {index === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1 }}
                            className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
                        >
                            <motion.div
                                animate={{ y: [0, 8, 0] }}
                                transition={{
                                    duration: 1.8,
                                    repeat: Infinity,
                                }}
                                className="text-[9px] uppercase tracking-[0.5em] text-white/30"
                            >
                                Continue ↓
                            </motion.div>
                        </motion.div>
                    )}

                </div>
            ))}

        </section>
    );
}

export default PhotoJourney;