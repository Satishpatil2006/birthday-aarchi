"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Gift,
  Sparkles,
  Music2,
  Star,
  Cake,
  Mail,
  ChevronDown,
} from "lucide-react";
import confetti from "canvas-confetti";

const memories = [
  {
    image:
      "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800",
    title: "Beautiful Moments",
    subtitle: "Every moment is special",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800",
    title: "Endless Smiles",
    subtitle: "Keep smiling always",
  },
  {
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800",
    title: "Celebrations",
    subtitle: "Life is a beautiful journey",
  },
];

export default function Home() {
  const [giftOpened, setGiftOpened] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);

  const celebrate = () => {
    confetti({
      particleCount: 180,
      spread: 110,
      origin: { y: 0.65 },
    });
  };

  const openGift = () => {
    setGiftOpened(true);
    celebrate();
  };

  const blowCandles = () => {
    setCandlesBlown(true);
    celebrate();
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#10091f] text-white">
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/20 blur-[120px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-pink-600/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-amber-500/10 blur-[120px]" />
      </div>

      {/* NAVIGATION */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-7 md:px-16">
        <div className="flex items-center gap-2">
          <Heart className="fill-pink-400 text-pink-400" size={20} />
          <span className="font-serif text-xl tracking-widest">
            A SPECIAL DAY
          </span>
        </div>

        <span className="text-xs tracking-[0.3em] text-purple-200">
          MADE WITH LOVE ✨
        </span>
      </nav>

      {/* HERO SECTION */}
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-white/5 px-5 py-3 text-sm text-pink-200 backdrop-blur-xl">
            <Sparkles size={16} />
            A little surprise made just for you
            <Sparkles size={16} />
          </div>

          <p className="mb-5 text-sm uppercase tracking-[0.5em] text-amber-200">
            Today is all about
          </p>

          <h1 className="font-serif text-6xl font-bold tracking-tight md:text-9xl">
            <span className="bg-gradient-to-r from-pink-300 via-purple-200 to-amber-200 bg-clip-text text-transparent">
              Aarchi
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mx-auto mt-8 max-w-xl text-lg leading-8 text-purple-100/70 md:text-xl"
          >
            Some people make the world brighter just by being in it.
            Today, we celebrate one of those people.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document
                .getElementById("celebration")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-9 py-4 font-semibold shadow-lg shadow-pink-500/20 transition"
          >
            Begin Your Surprise <Sparkles className="ml-2 inline" size={18} />
          </motion.button>
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 text-purple-200/60"
        >
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* CELEBRATION SECTION */}
      <section
        id="celebration"
        className="relative px-6 py-28 text-center md:px-16"
      >
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-amber-200">
          A day to remember
        </p>

        <h2 className="font-serif text-4xl md:text-6xl">
          Happy Birthday,
          <span className="block bg-gradient-to-r from-pink-300 to-amber-200 bg-clip-text text-transparent">
            Beautiful Aarchi!
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-2xl leading-8 text-purple-100/60">
          May your life be filled with happiness, endless opportunities,
          unforgettable adventures and countless reasons to smile.
        </p>

        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="mx-auto mt-12 text-7xl"
        >
          🎉
        </motion.div>

        <button
          onClick={celebrate}
          className="mt-8 rounded-full border border-pink-300/30 px-8 py-3 text-pink-200 transition hover:bg-pink-400/10"
        >
          Celebrate! 🎊
        </button>
      </section>

      {/* MEMORIES GALLERY */}
      <section className="px-6 py-24 md:px-16">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.4em] text-amber-200">
            A collection of happiness
          </p>
          <h2 className="font-serif text-4xl md:text-5xl">
            Beautiful Memories
          </h2>
          <p className="mt-4 text-sm text-purple-200/50">
            Placeholder pictures — your real memories can go here.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl"
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={memory.image}
                  alt={memory.title}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              <div className="px-4 py-5">
                <h3 className="font-serif text-2xl">{memory.title}</h3>
                <p className="mt-2 text-sm text-purple-200/50">
                  {memory.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BIRTHDAY CAKE */}
      <section className="px-6 py-28 text-center">
        <div className="mb-8 flex justify-center">
          <Cake className="text-pink-300" size={35} />
        </div>

        <h2 className="font-serif text-4xl md:text-5xl">
          Make a Birthday Wish
        </h2>

        <p className="mt-5 text-purple-100/60">
          Close your eyes, make a wish and blow out the candles!
        </p>

        <div className="my-12">
          <div className="text-8xl">🕯️</div>

          <div className="mx-auto mt-2 flex h-24 w-64 items-center justify-center rounded-2xl border-b-8 border-pink-700 bg-gradient-to-b from-pink-400 to-pink-600 text-4xl shadow-2xl shadow-pink-500/20">
            🎂
          </div>

          <AnimatePresence>
            {!candlesBlown && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="mt-5 text-amber-200"
              >
                ✨ Make a wish! ✨
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          onClick={blowCandles}
          disabled={candlesBlown}
          className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-9 py-4 font-semibold transition hover:scale-105 disabled:opacity-60"
        >
          {candlesBlown ? "Wish Sent! 💖" : "Blow Out Candles"}
        </button>
      </section>

      {/* GIFT SECTION */}
      <section className="px-6 py-24 text-center">
        <div className="mb-5 flex justify-center">
          <Gift className="text-amber-200" size={35} />
        </div>

        <h2 className="font-serif text-4xl md:text-5xl">
          A Little Surprise
        </h2>

        <p className="mt-5 text-purple-100/60">
          There is something special waiting for you.
        </p>

        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={openGift}
          className="mt-12 text-8xl"
        >
          {giftOpened ? "🎀" : "🎁"}
        </motion.button>

        <AnimatePresence>
          {giftOpened && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mx-auto mt-10 max-w-lg rounded-3xl border border-pink-300/20 bg-white/5 p-8 backdrop-blur-xl"
            >
              <Star className="mx-auto mb-5 text-amber-200" size={35} />

              <h3 className="font-serif text-3xl text-pink-200">
                You Are Special!
              </h3>

              <p className="mt-5 leading-8 text-purple-100/70">
                Never forget how amazing you are. Keep dreaming, keep
                growing, and keep shining. The world needs your smile!
              </p>

              <div className="mt-5 text-3xl">💝</div>
            </motion.div>
          )}
        </AnimatePresence>

        {!giftOpened && (
          <p className="mt-5 text-xs tracking-widest text-pink-200/60">
            TAP TO OPEN YOUR GIFT
          </p>
        )}
      </section>

      {/* PERSONAL LETTER */}
      <section className="px-6 py-28 text-center">
        <div className="mb-5 flex justify-center">
          <Mail className="text-pink-300" size={35} />
        </div>

        <h2 className="font-serif text-4xl md:text-5xl">
          A Letter For You
        </h2>

        <p className="mt-5 text-purple-100/60">
          Some wishes deserve more than just words.
        </p>

        <button
          onClick={() => setLetterOpened(!letterOpened)}
          className="mt-10 rounded-full border border-pink-300/30 px-8 py-4 text-pink-200 transition hover:bg-pink-400/10"
        >
          {letterOpened ? "Close Letter 💌" : "Read Your Letter 💌"}
        </button>

        <AnimatePresence>
          {letterOpened && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="mx-auto mt-10 max-w-2xl rounded-3xl border border-amber-200/20 bg-gradient-to-br from-purple-900/70 to-pink-900/40 p-8 text-left shadow-2xl md:p-12"
            >
              <h3 className="mb-6 font-serif text-3xl text-amber-200">
                Dear Aarchi,
              </h3>

              <p className="leading-9 text-purple-50/80">
                On your special day, I just want to wish you all the
                happiness in the world.
                <br />
                <br />
                May every new day bring you closer to your dreams. May
                you always find reasons to laugh, people who appreciate
                you, and opportunities that make you shine.
                <br />
                <br />
                Keep being the wonderful person you are. Never stop
                believing in yourself.
                <br />
                <br />
                Wishing you a lifetime of beautiful memories, success,
                love and happiness.
              </p>

              <p className="mt-8 font-serif text-2xl text-pink-200">
                With lots of wishes and love ❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* FINAL CELEBRATION */}
      <section className="relative px-6 py-32 text-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-8 text-6xl"
        >
          ✨
        </motion.div>

        <p className="mb-5 text-sm uppercase tracking-[0.5em] text-amber-200">
          One last thing
        </p>

        <h2 className="font-serif text-5xl leading-tight md:text-7xl">
          Keep Shining,
          <span className="block bg-gradient-to-r from-pink-300 to-amber-200 bg-clip-text text-transparent">
            Aarchi!
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-xl leading-8 text-purple-100/60">
          This little website is just a reminder that you deserve all
          the beautiful things life has to offer.
        </p>

        <button
          onClick={celebrate}
          className="mt-12 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-amber-500 px-10 py-5 font-semibold shadow-xl shadow-purple-500/20 transition hover:scale-105"
        >
          Celebrate Again 🎆
        </button>

        <div className="mt-24 border-t border-white/10 pt-8 text-sm text-purple-200/40">
          Made with <Heart className="mx-1 inline fill-pink-400 text-pink-400" size={13} /> for Aarchi
          <p className="mt-2">A little website. A lot of love. ✨</p>
        </div>
      </section>
    </main>
  );
}