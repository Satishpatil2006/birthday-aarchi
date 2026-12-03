"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Gift,
  Sparkles,
  Star,
  Cake,
  Mail,
  Camera,
} from "lucide-react";
import confetti from "canvas-confetti";

const memories = [
  {
    image: "/images/aarchi-portrait.jpg",
    title: "Simply Beautiful",
    subtitle: "A smile that makes every moment brighter.",
  },
  {
    image: "/images/aarchi-friends.jpg",
    title: "Beautiful Together",
    subtitle: "Memories worth keeping forever.",
  },
  {
    image: "/images/guduu-portrait.jpg",
    title: "Elegance & Grace",
    subtitle: "A special moment captured in time.",
  },
];

export default function Home() {
  const [giftOpened, setGiftOpened] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);

  const celebrate = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#f9a8d4", "#c084fc", "#fcd34d", "#ffffff"],
    });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#10091f] text-white">

      {/* BACKGROUND */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/20 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-pink-600/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-amber-500/10 blur-[120px]" />

        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-purple-200/30"
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
            }}
          >
            ✦
          </motion.span>
        ))}
      </div>

      {/* NAVBAR */}

      <nav className="relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-6 md:px-16">
        <div className="flex items-center gap-2">
          <Heart className="fill-pink-400 text-pink-400" />
          <span className="font-serif tracking-[0.2em]">
            A SPECIAL DAY
          </span>
        </div>

        <div className="hidden gap-8 text-sm text-purple-100/70 md:flex">
          <button onClick={() => scrollTo("celebration")}>
            Celebration
          </button>
          <button onClick={() => scrollTo("memories")}>
            Memories
          </button>
          <button onClick={() => scrollTo("letter")}>
            Letter
          </button>
        </div>

        <span className="text-xs tracking-widest text-amber-200">
          MADE WITH LOVE ✨
        </span>
      </nav>

      {/* HERO */}

      <section className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-5 text-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-purple-300/20 bg-white/5 px-6 py-3 text-sm text-pink-200">
            <Sparkles size={16} />
            A little surprise made just for you
            <Sparkles size={16} />
          </div>

          <p className="mb-5 text-xs uppercase tracking-[0.5em] text-amber-200">
            Today is all about
          </p>

          <h1 className="font-serif text-7xl font-bold md:text-[130px]">
            <span className="bg-gradient-to-r from-pink-300 via-purple-200 to-amber-200 bg-clip-text text-transparent">
              Aarchi
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-9 text-purple-100/70">
            Some people make the world brighter just by being in it.
            Today, we celebrate one of those beautiful souls.
          </p>

          <button
            onClick={() => scrollTo("celebration")}
            className="mt-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-10 py-4 font-semibold shadow-xl shadow-pink-500/20"
          >
            Begin Your Surprise ✨
          </button>
        </motion.div>
      </section>

      {/* CELEBRATION */}

      <section
        id="celebration"
        className="relative z-10 px-6 py-28 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-5 text-sm uppercase tracking-[0.4em] text-amber-200">
            A day to remember
          </p>

          <h2 className="font-serif text-4xl md:text-7xl">
            Happy Birthday,
            <span className="mt-3 block text-pink-300">
              Beautiful Aarchi!
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl leading-9 text-purple-100/60">
            May your life be filled with happiness, endless opportunities,
            unforgettable adventures and countless reasons to smile.
            May all your dreams find their way to reality.
          </p>

          <div className="my-12 text-8xl">🎉</div>

          <button
            onClick={celebrate}
            className="rounded-full border border-pink-300/30 px-9 py-3 text-pink-200"
          >
            Celebrate! 🎊
          </button>
        </motion.div>
      </section>

      {/* FEATURED PHOTO */}

      <section className="relative z-10 px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mx-auto w-full max-w-md"
          >
            <div className="rounded-[30px] border border-white/15 bg-white/5 p-3">
              <img
                src="/images/aarchi-portrait.jpg"
                alt="Aarchi"
                className="h-[430px] w-full rounded-[23px] object-cover"
              />
            </div>
          </motion.div>

          <div className="text-center md:text-left">
            <Camera className="mx-auto mb-6 text-pink-300 md:mx-0" size={32} />

            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200">
              A little appreciation
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              Your smile makes
              <span className="block text-pink-300">
                everything brighter.
              </span>
            </h2>

            <p className="mt-7 leading-9 text-purple-100/60">
              Keep being yourself. Keep dreaming big, keep exploring,
              and never stop believing in the beautiful things waiting
              for you.
            </p>

            <Heart className="mt-8 fill-pink-400 text-pink-400" />
          </div>
        </div>
      </section>

      {/* MEMORIES */}

      <section
        id="memories"
        className="relative z-10 px-6 py-28 md:px-16"
      >
        <div className="mb-16 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200">
            A collection of happiness
          </p>

          <h2 className="font-serif text-4xl md:text-6xl">
            Beautiful Memories
          </h2>

          <p className="mt-5 text-purple-200/50">
            Every picture tells a little story.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-9 md:grid-cols-3">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-3"
            >
              <img
                src={memory.image}
                alt={memory.title}
                className="h-[390px] w-full rounded-[21px] object-cover"
              />

              <div className="px-4 py-6">
                <h3 className="font-serif text-2xl text-pink-100">
                  {memory.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-purple-200/50">
                  {memory.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CAKE */}

      <section className="relative z-10 px-6 py-28 text-center">
        <Cake className="mx-auto mb-7 text-pink-300" size={38} />

        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200">
          Make a wish
        </p>

        <h2 className="font-serif text-4xl md:text-6xl">
          A Birthday Wish
        </h2>

        <p className="mt-6 text-purple-100/60">
          Close your eyes, make a wish and blow out the candles!
        </p>

        <div className="my-12">
          <div className="text-6xl">
            {candlesBlown ? "✨" : "🕯️ 🕯️ 🕯️"}
          </div>

          <div className="mx-auto mt-4 flex h-28 w-64 items-center justify-center rounded-2xl border-b-8 border-pink-700 bg-gradient-to-b from-pink-400 to-pink-600 text-5xl">
            🎂
          </div>
        </div>

        <button
          onClick={() => {
            setCandlesBlown(true);
            celebrate();
          }}
          disabled={candlesBlown}
          className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-10 py-4 font-semibold disabled:opacity-60"
        >
          {candlesBlown ? "Your wish has been sent! 💖" : "Blow Out Candles"}
        </button>
      </section>

      {/* SURPRISE GIFT */}

      <section className="relative z-10 px-6 py-28 text-center">
        <Gift className="mx-auto mb-7 text-amber-200" size={38} />

        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200">
          Something special
        </p>

        <h2 className="font-serif text-4xl md:text-6xl">
          A Little Surprise
        </h2>

        <p className="mt-6 text-purple-100/60">
          There is something special waiting just for you.
        </p>

        <button
          onClick={() => {
            setGiftOpened(true);
            celebrate();
          }}
          className="mt-12 text-8xl"
        >
          {giftOpened ? "🎀" : "🎁"}
        </button>

        <AnimatePresence>
          {giftOpened && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-10 max-w-xl rounded-[30px] border border-pink-300/20 bg-white/[0.05] p-10"
            >
              <Star className="mx-auto mb-6 text-amber-200" size={38} />

              <h3 className="font-serif text-3xl text-pink-200">
                You Are Special!
              </h3>

              <p className="mt-6 leading-9 text-purple-100/70">
                Never forget how amazing you are. Keep dreaming,
                keep growing, and keep shining. May happiness
                follow you wherever life takes you.
              </p>

              <div className="mt-6 text-4xl">💝</div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* PERSONAL LETTER */}

      <section
        id="letter"
        className="relative z-10 px-6 py-28 text-center"
      >
        <Mail className="mx-auto mb-7 text-pink-300" size={38} />

        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-amber-200">
          A message from the heart
        </p>

        <h2 className="font-serif text-4xl md:text-6xl">
          A Letter For You
        </h2>

        <p className="mt-6 text-purple-100/60">
          Some wishes deserve more than just words.
        </p>

        <button
          onClick={() => setLetterOpened(!letterOpened)}
          className="mt-10 rounded-full border border-pink-300/30 px-9 py-4 text-pink-200"
        >
          {letterOpened ? "Close Letter 💌" : "Read Your Letter 💌"}
        </button>

        <AnimatePresence>
          {letterOpened && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto mt-12 max-w-2xl rounded-[30px] border border-amber-200/20 bg-purple-900/50 p-8 text-left md:p-12"
            >
              <p className="mb-7 text-sm uppercase tracking-widest text-amber-200">
                A little note for someone special
              </p>

              <h3 className="mb-7 font-serif text-3xl text-amber-200">
                Dear Aarchi,
              </h3>

              <p className="leading-9 text-purple-50/80">
                On your special day, I just want to wish you all
                the happiness in the world.

                <br /><br />

                May every new day bring you closer to your dreams.
                May you always find reasons to laugh, people who
                appreciate you, and opportunities that make you shine.

                <br /><br />

                Keep being the wonderful person you are.
                Never stop believing in yourself.

                <br /><br />

                Wishing you a lifetime of beautiful memories,
                success, love and happiness.
              </p>

              <p className="mt-9 font-serif text-2xl text-pink-200">
                With lots of wishes and love ❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* FINAL SECTION */}

      <section className="relative z-10 px-6 py-36 text-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-8 text-6xl"
        >
          ✨
        </motion.div>

        <p className="mb-6 text-xs uppercase tracking-[0.5em] text-amber-200">
          One last thing
        </p>

        <h2 className="font-serif text-5xl md:text-8xl">
          Keep Shining,
          <span className="mt-3 block text-pink-300">
            Aarchi!
          </span>
        </h2>

        <p className="mx-auto mt-9 max-w-xl leading-9 text-purple-100/60">
          This little website is just a reminder that you deserve
          all the beautiful things life has to offer.
          May your journey always be filled with happiness.
        </p>

        <button
          onClick={celebrate}
          className="mt-12 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-amber-500 px-11 py-5 font-semibold"
        >
          Celebrate Again 🎆
        </button>

        <footer className="mx-auto mt-28 max-w-4xl border-t border-white/10 pt-9">
          <div className="flex items-center justify-center gap-2 text-sm text-purple-200/50">
            Made with
            <Heart className="fill-pink-400 text-pink-400" size={15} />
            for Aarchi
          </div>

          <p className="mt-4 font-serif text-lg text-pink-200/70">
            A little website. A lot of love. ✨
          </p>

          <p className="mt-8 text-xs tracking-widest text-purple-200/30">
            HAPPY BIRTHDAY
          </p>
        </footer>
      </section>

    </main>
  );
}