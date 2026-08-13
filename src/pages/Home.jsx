import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Opening from "../components/Opening";
import Hero from "../components/Hero";
import LoveLetter from "../components/LoveLetter";
import WhyYou from "../components/WhyYou";
import Confession from "../components/Confession";
import FinalMessage from "../components/FinalMessage";
import PhotoJourney from "../components/PhotoJourney";



function Home() {
    const [opened, setOpened] = useState(false);

    return (
        <main className="min-h-screen overflow-hidden bg-[#080608] text-white">

            <AnimatePresence mode="wait">

                {!opened ? (
                    <Opening onOpen={() => setOpened(true)} />
                ) : (

                    <motion.div
                        key="website"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    >

                        {/* HERO */}
                        <Hero />
                        <PhotoJourney />

                        {/* LOVE LETTER */}
                        <LoveLetter />
                        <WhyYou />
                        <Confession />
                        <FinalMessage />

                    </motion.div>

                )}

            </AnimatePresence>

        </main>
    );
}

export default Home;