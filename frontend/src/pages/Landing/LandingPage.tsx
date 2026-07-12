import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Coffee,
  MapPin,
  Music2,
  Pizza,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f0e8] text-[#171717]">
      <nav className="border-b-[1.5px] border-black px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="/"
            style={{
              display: "inline-block",
              fontFamily: '"Fraunces", serif',
              fontSize: "3.6rem",
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.06em",
              color: "#171717",
              textDecoration: "none",
            }}
          >
            after5
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="hidden px-4 py-2 text-sm font-medium transition hover:underline md:block"
            >
              Join a plan
            </button>

            <button
              type="button"
              className="ink-border rounded-full bg-[#f5f0e8] px-5 py-2 text-sm font-semibold transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              Log in
            </button>
          </div>
        </div>
      </nav>

      <section className="mx-auto grid min-h-[calc(100vh-82px)] max-w-7xl items-center gap-10 px-6 py-14 md:px-12 lg:grid-cols-[1fr_0.9fr]">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, rotate: -5 }}
            animate={{ opacity: 1, rotate: -2 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 border-[1.5px] border-black bg-[#fffdf8] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <span>Plans everyone agrees on</span>
            <ArrowUpRight size={15} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="font-display max-w-3xl text-6xl font-semibold leading-[0.93] tracking-[-0.045em] sm:text-7xl lg:text-[88px]"
          >
            Your group chat
            <span className="block italic">finally made a plan.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-7 max-w-xl text-lg leading-8 text-[#45423d]"
          >
            After5 takes everyone&apos;s budgets, schedules, locations, and
            random opinions and turns them into one night that actually works.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <button
              type="button"
              onClick={() => navigate("/create")}
              className="ink-border inline-flex items-center justify-center gap-2 rounded-full bg-black px-7 py-4 font-semibold text-[#f5f0e8] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              Plan tonight
              <ArrowUpRight size={18} />
            </button>

            <button
              type="button"
              className="ink-border rounded-full bg-[#fffdf8] px-7 py-4 font-semibold transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              Join with a code
            </button>
          </motion.div>

          <p className="mt-6 text-sm text-[#605b54]">
            No endless “I&apos;m down for anything.” No one person doing all the
            work.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 1 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="ink-border relative min-h-[520px] overflow-hidden rounded-[28px] bg-[#fffdf8] p-6 md:p-8">
            <div className="absolute inset-0 opacity-[0.08]">
              <CafeSketch />
            </div>

            <div className="relative z-10 flex items-center justify-between border-b border-black pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em]">
                  Friday night
                </p>

                <h2 className="font-display mt-1 text-3xl font-semibold">
                  The compromise plan
                </h2>
              </div>

              <div className="font-display flex h-16 w-16 rotate-[6deg] items-center justify-center rounded-full border-[1.5px] border-black bg-[#f5f0e8] text-lg font-semibold">
                94%
              </div>
            </div>

            <div className="relative z-10 mt-8 space-y-5">
              <PlanStop
                time="7:00"
                title="Pizza first"
                description="Casual, under budget, and close to everyone."
                icon={<Pizza size={22} />}
              />

              <DoodlePath />

              <PlanStop
                time="8:20"
                title="Walk by the river"
                description="Low effort, outside, and only twelve minutes."
                icon={<MapPin size={22} />}
              />

              <DoodlePath />

              <PlanStop
                time="9:00"
                title="Coffee and live music"
                description="Still home before the earliest cutoff."
                icon={<Music2 size={22} />}
              />
            </div>

            <motion.div
              animate={{
                rotate: [-5, 4, -5],
                y: [0, -3, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-black bg-[#f5f0e8]"
            >
              <Coffee size={27} />
            </motion.div>
          </div>

          <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full rounded-[28px] border-[1.5px] border-black bg-[#d8cfbf]" />
        </motion.div>
      </section>
    </main>
  );
}

type PlanStopProps = {
  time: string;
  title: string;
  description: string;
  icon: ReactNode;
};

function PlanStop({
  time,
  title,
  description,
  icon,
}: PlanStopProps) {
  return (
    <div className="grid grid-cols-[54px_1fr] gap-4">
      <div className="flex h-12 w-12 rotate-[-3deg] items-center justify-center rounded-full border-[1.5px] border-black bg-[#f5f0e8]">
        {icon}
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em]">
          {time} PM
        </p>

        <h3 className="font-display mt-1 text-2xl font-semibold">
          {title}
        </h3>

        <p className="mt-1 max-w-sm text-sm leading-6 text-[#5d5850]">
          {description}
        </p>
      </div>
    </div>
  );
}

function DoodlePath() {
  return (
    <svg
      width="46"
      height="34"
      viewBox="0 0 46 34"
      fill="none"
      className="ml-1"
      aria-hidden="true"
    >
      <path
        d="M22 1C18 8 29 11 23 17C17 23 26 27 22 33"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 4"
        className="sketch-line"
      />
    </svg>
  );
}

function CafeSketch() {
  return (
    <svg
      viewBox="0 0 600 600"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M40 70H560V530H40Z" />
      <path d="M70 100H250V260H70Z" />
      <path d="M290 100H520V220H290Z" />
      <path d="M290 250H520V430H290Z" />

      <circle cx="160" cy="175" r="55" />
      <path d="M160 130V175L200 195" />

      <path d="M95 475H500" />
      <path d="M120 475V545M450 475V545" />

      <path d="M230 390H390L430 475H190Z" />
      <path d="M250 390V470M370 390V470" />

      <path d="M330 75V145" />
      <path d="M290 145C290 110 370 110 370 145" />
      <path d="M275 145H385" />

      <path d="M420 140C440 110 465 115 470 150" />
      <path d="M440 160V200" />
      <path d="M400 190H490" />
    </svg>
  );
}

export default LandingPage;