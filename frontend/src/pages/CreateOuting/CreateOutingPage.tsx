import { type ChangeEvent, type FormEvent, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  MapPin,
  NotebookPen,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import { createOuting } from "../../services/outingService";
import type {
  CreateOutingRequest,
  Outing,
  PlanningMode,
} from "../../types/outing";

type FormState = {
  name: string;
  planning_mode: PlanningMode;
  outing_date: string;
  outing_time: string;
  city: string;
  notes: string;
};

const initialFormState: FormState = {
  name: "",
  planning_mode: "group",
  outing_date: "",
  outing_time: "",
  city: "",
  notes: "",
};

function formatOutingDate(dateValue: string): string {
  return new Date(`${dateValue}T12:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatOutingTime(timeValue: string): string {
  const [hoursString, minutesString] = timeValue.split(":");
  const hours = Number(hoursString);
  const minutes = Number(minutesString);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  const displayMinutes = String(minutes).padStart(2, "0");

  return `${displayHours}:${displayMinutes} ${period}`;
}

function CreateOutingPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [createdOuting, setCreatedOuting] = useState<Outing | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleInputChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  function selectPlanningMode(planningMode: PlanningMode) {
    setFormData((currentFormData) => ({
      ...currentFormData,
      planning_mode: planningMode,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setErrorMessage("");

    const requestData: CreateOutingRequest = {
      name: formData.name.trim(),
      planning_mode: formData.planning_mode,
      outing_date: formData.outing_date,
      outing_time: formData.outing_time,
      city: formData.city.trim(),
      notes: formData.notes.trim() || null,
    };

    try {
      const outing = await createOuting(requestData);
      setCreatedOuting(outing);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We could not create your outing. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleCopyInviteCode() {
    if (!createdOuting?.invite_code) {
      return;
    }

    try {
      await navigator.clipboard.writeText(createdOuting.invite_code);
      setHasCopied(true);

      window.setTimeout(() => {
        setHasCopied(false);
      }, 1800);
    } catch {
      setErrorMessage("The invite code could not be copied automatically.");
    }
  }

  function handleContinue() {
    if (!createdOuting) {
      return;
    }

    if (createdOuting.planning_mode === "group") {
      navigate(`/waiting/${createdOuting.id}`);
      return;
    }

    navigate(`/preferences/${createdOuting.id}`);
  }

  function handleCreateAnother() {
    setCreatedOuting(null);
    setFormData(initialFormState);
    setErrorMessage("");
    setHasCopied(false);
  }

  const isGroupOuting = createdOuting?.planning_mode === "group";

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f0e8] text-[#171717]">
      <nav className="border-b-[1.5px] border-black px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="brand-logo">
            after5
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold transition hover:-translate-x-1"
          >
            <ArrowLeft size={17} strokeWidth={1.8} />
            Back home
          </Link>
        </div>
      </nav>

      <section className="relative mx-auto grid max-w-7xl gap-12 px-6 py-12 md:px-12 md:py-16 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative"
        >
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em]">
            <NotebookPen size={16} strokeWidth={1.8} />
            Planning notebook · page 01
          </p>

          <h1 className="font-display max-w-lg text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            Start with the basics.
          </h1>

          <p className="mt-7 max-w-md text-base leading-7 text-black/65">
            Plan something for yourself or bring everyone together. Either way,
            we will help turn the idea into a night that actually works.
          </p>

          <div className="mt-12 max-w-sm rotate-[-2deg] border-[1.5px] border-black bg-[#fffdf8] p-6 shadow-[5px_5px_0_#171717]">
            <p className="font-display text-2xl font-semibold">
              Two ways to plan
            </p>

            <div className="mt-5 space-y-5 text-sm">
              <div className="flex gap-3">
                <UserRound className="mt-0.5 shrink-0" size={20} />

                <div>
                  <p className="font-semibold">Just me</p>

                  <p className="mt-1 leading-6 text-black/60">
                    Build a plan around your own time, budget, energy, and
                    preferences.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <UsersRound className="mt-0.5 shrink-0" size={20} />

                <div>
                  <p className="font-semibold">A group</p>

                  <p className="mt-1 leading-6 text-black/60">
                    Invite friends, collect everyone&apos;s constraints, and
                    find the best compromise.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <svg
            aria-hidden="true"
            className="absolute -bottom-14 right-4 hidden h-28 w-40 lg:block"
            viewBox="0 0 160 110"
            fill="none"
          >
            <motion.path
              d="M8 15C35 9 38 47 67 44C97 41 88 83 128 78"
              stroke="#171717"
              strokeWidth="1.7"
              strokeDasharray="5 7"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.3, duration: 1.2 }}
            />

            <path
              d="M118 69L130 78L117 87"
              stroke="#171717"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.aside>

        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.5 }}
          className="relative"
        >
          <div className="absolute -left-4 top-7 hidden h-12 w-20 rotate-[-7deg] border-x border-black/20 bg-[#e9dec8]/70 lg:block" />

          <div className="relative border-[1.5px] border-black bg-[#fffdf8] p-6 shadow-[7px_7px_0_#171717] sm:p-9 lg:p-11">
            {createdOuting ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[600px] flex-col justify-between"
              >
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-black bg-[#f5f0e8]">
                    <Check size={27} strokeWidth={2} />
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em]">
                    Plan created
                  </p>

                  <h2 className="font-display mt-3 text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
                    Your outing is ready.
                  </h2>

                  <div className="mt-5 inline-block rotate-[-1deg] border-b-[1.5px] border-black px-1 pb-1">
                    <p className="font-display text-2xl font-semibold sm:text-3xl">
                      {createdOuting.name}
                    </p>
                  </div>

                  <p className="mt-6 max-w-lg leading-7 text-black/65">
                    {isGroupOuting
                      ? "Send the invite code to everyone joining. They will use it to enter the planning room."
                      : "Next, tell us what kind of night works for you so we can build a realistic plan around your preferences."}
                  </p>

                  {isGroupOuting && createdOuting.invite_code ? (
                    <div className="relative mx-auto mt-10 max-w-md rotate-[-1deg] border-[1.5px] border-black bg-[#f5f0e8] p-8 text-center shadow-[4px_4px_0_#171717]">
                      <Sparkles
                        className="absolute -right-4 -top-4 bg-[#fffdf8]"
                        size={30}
                        strokeWidth={1.5}
                      />

                      <p className="text-xs font-semibold uppercase tracking-[0.24em]">
                        Invite code
                      </p>

                      <p className="font-display mt-4 text-5xl font-semibold tracking-[0.18em] sm:text-6xl">
                        {createdOuting.invite_code}
                      </p>

                      <button
                        type="button"
                        onClick={handleCopyInviteCode}
                        className="mx-auto mt-6 flex items-center gap-2 text-sm font-semibold underline decoration-1 underline-offset-4"
                      >
                        {hasCopied ? (
                          <>
                            <Check size={16} />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={16} />
                            Copy code
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="mx-auto mt-10 max-w-md rotate-[1deg] border-[1.5px] border-black bg-[#f5f0e8] p-8 shadow-[4px_4px_0_#171717]">
                      <UserRound size={28} strokeWidth={1.6} />

                      <p className="font-display mt-5 text-3xl font-semibold">
                        A night built around you.
                      </p>

                      <p className="mt-3 leading-7 text-black/60">
                        No invitations or voting. We will use only your own
                        constraints and preferences.
                      </p>
                    </div>
                  )}

                  <div className="mt-10 grid gap-4 border-y border-dashed border-black/35 py-6 sm:grid-cols-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-black/45">
                        Date
                      </p>

                      <p className="mt-2 font-semibold">
                        {formatOutingDate(createdOuting.outing_date)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-black/45">
                        Time
                      </p>

                      <p className="mt-2 font-semibold">
                        {formatOutingTime(createdOuting.outing_time)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-black/45">
                        City
                      </p>

                      <p className="mt-2 font-semibold">
                        {createdOuting.city}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    className="w-full sm:w-auto"
                    onClick={handleContinue}
                  >
                    {isGroupOuting
                      ? "Go to planning room"
                      : "Add my preferences"}

                    <ArrowRight size={18} />
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full sm:w-auto"
                    onClick={handleCreateAnother}
                  >
                    Create another
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="border-b border-dashed border-black/35 pb-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                    New outing
                  </p>

                  <h2 className="font-display mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                    Who are we planning for?
                  </h2>
                </div>

                <div className="mt-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <button
                      type="button"
                      aria-pressed={formData.planning_mode === "solo"}
                      onClick={() => selectPlanningMode("solo")}
                      className={`min-h-36 border-[1.5px] border-black p-5 text-left transition ${
                        formData.planning_mode === "solo"
                          ? "translate-x-[2px] translate-y-[2px] bg-[#171717] text-[#fffdf8] shadow-none"
                          : "bg-[#f5f0e8] shadow-[3px_3px_0_#171717] hover:-translate-y-1"
                      }`}
                    >
                      <UserRound size={24} strokeWidth={1.7} />

                      <p className="font-display mt-4 text-2xl font-semibold">
                        Just me
                      </p>

                      <p
                        className={`mt-2 text-sm leading-6 ${
                          formData.planning_mode === "solo"
                            ? "text-white/65"
                            : "text-black/55"
                        }`}
                      >
                        Plan around my own preferences.
                      </p>
                    </button>

                    <button
                      type="button"
                      aria-pressed={formData.planning_mode === "group"}
                      onClick={() => selectPlanningMode("group")}
                      className={`min-h-36 border-[1.5px] border-black p-5 text-left transition ${
                        formData.planning_mode === "group"
                          ? "translate-x-[2px] translate-y-[2px] bg-[#171717] text-[#fffdf8] shadow-none"
                          : "bg-[#f5f0e8] shadow-[3px_3px_0_#171717] hover:-translate-y-1"
                      }`}
                    >
                      <UsersRound size={24} strokeWidth={1.7} />

                      <p className="font-display mt-4 text-2xl font-semibold">
                        A group
                      </p>

                      <p
                        className={`mt-2 text-sm leading-6 ${
                          formData.planning_mode === "group"
                            ? "text-white/65"
                            : "text-black/55"
                        }`}
                      >
                        Invite friends and find a compromise.
                      </p>
                    </button>
                  </div>
                </div>

                <div className="mt-9 space-y-7 border-t border-dashed border-black/35 pt-8">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">
                      Outing name
                    </span>

                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      maxLength={120}
                      placeholder="Friday night, Maya's birthday..."
                      className="w-full rounded-none border-0 border-b-[1.5px] border-black bg-transparent px-0 py-3 text-lg outline-none placeholder:text-black/30 focus:border-b-[3px]"
                    />
                  </label>

                  <div className="grid gap-7 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 flex items-center gap-2 text-sm font-semibold">
                        <CalendarDays size={16} strokeWidth={1.8} />
                        Date
                      </span>

                      <input
                        required
                        type="date"
                        name="outing_date"
                        value={formData.outing_date}
                        onChange={handleInputChange}
                        className="w-full rounded-none border-0 border-b-[1.5px] border-black bg-transparent px-0 py-3 outline-none focus:border-b-[3px]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 flex items-center gap-2 text-sm font-semibold">
                        <Clock3 size={16} strokeWidth={1.8} />
                        Time
                      </span>

                      <input
                        required
                        type="time"
                        name="outing_time"
                        value={formData.outing_time}
                        onChange={handleInputChange}
                        className="w-full rounded-none border-0 border-b-[1.5px] border-black bg-transparent px-0 py-3 outline-none focus:border-b-[3px]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-semibold">
                      <MapPin size={16} strokeWidth={1.8} />
                      City
                    </span>

                    <input
                      required
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      maxLength={120}
                      placeholder="Chicago"
                      className="w-full rounded-none border-0 border-b-[1.5px] border-black bg-transparent px-0 py-3 text-lg outline-none placeholder:text-black/30 focus:border-b-[3px]"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold">
                      A note{" "}
                      <span className="font-normal text-black/45">
                        — optional
                      </span>
                    </span>

                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      maxLength={1000}
                      rows={4}
                      placeholder={
                        formData.planning_mode === "group"
                          ? "Keep it relaxed, near the train, celebrating something..."
                          : "I want to get out of the house, keep it inexpensive, try something new..."
                      }
                      className="w-full resize-none border-[1.5px] border-black bg-[#f5f0e8]/45 p-4 outline-none placeholder:text-black/30 focus:shadow-[3px_3px_0_#171717]"
                    />
                  </label>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mt-7 border-[1.5px] border-black bg-[#f2d9cf] px-4 py-3 text-sm font-medium"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="mt-9 flex flex-col items-start justify-between gap-5 border-t border-dashed border-black/35 pt-7 sm:flex-row sm:items-center">
                  <p className="max-w-xs text-xs leading-5 text-black/50">
                    {formData.planning_mode === "group"
                      ? "You will receive a private invite code to share with everyone joining."
                      : "After creating the outing, you will add your budget, transportation, energy, and preferences."}
                  </p>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    {isSubmitting ? "Creating plan..." : "Create plan"}

                    {!isSubmitting && <ArrowRight size={18} />}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </motion.section>
      </section>
    </main>
  );
}

export default CreateOutingPage;