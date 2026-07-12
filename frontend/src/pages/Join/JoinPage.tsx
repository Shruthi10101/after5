import { type FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MailOpen } from "lucide-react";

import InviteCodeForm from "./InviteCodeForm";
import OutingPreview from "./OutingPreview";

import { findOutingByInviteCode } from "../../services/outingService";
import { createParticipant } from "../../services/participantService";

import type { Outing } from "../../types/outing";

const VALID_INVITE_CHARACTERS = /[^A-HJ-NP-Z2-9]/g;

function JoinPage() {
  const navigate = useNavigate();

  const [inviteCode, setInviteCode] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [outing, setOuting] = useState<Outing | null>(null);
  const [isFinding, setIsFinding] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleInviteCodeChange(value: string) {
    const normalizedValue = value
      .toUpperCase()
      .replace(VALID_INVITE_CHARACTERS, "")
      .slice(0, 6);

    setInviteCode(normalizedValue);

    if (errorMessage) {
      setErrorMessage("");
    }
  }

  async function handleFindOuting(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (inviteCode.length !== 6) {
      setErrorMessage("Enter all six characters.");
      return;
    }

    setIsFinding(true);
    setErrorMessage("");

    try {
      const foundOuting = await findOutingByInviteCode(inviteCode);

      setOuting(foundOuting);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to find that outing.",
      );
    } finally {
      setIsFinding(false);
    }
  }

  async function handleJoin(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!outing || !displayName.trim()) {
      return;
    }

    setIsJoining(true);
    setErrorMessage("");

    try {
      const participant = await createParticipant(outing.id, {
        display_name: displayName.trim(),
      });

      sessionStorage.setItem(
        `after5-participant-${outing.id}`,
        JSON.stringify(participant),
      );

      navigate(`/waiting/${outing.id}`, {
        state: {
          participant,
        },
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to join.",
      );
    } finally {
      setIsJoining(false);
    }
  }

  function handleBack() {
    setOuting(null);
    setDisplayName("");
    setErrorMessage("");
  }

  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#171717]">
      <nav className="border-b-[1.5px] border-black px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="brand-logo">
            after5
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold transition hover:-translate-x-1"
          >
            <ArrowLeft size={17} />
            Back home
          </Link>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-12 md:px-12 md:py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <motion.aside
          initial={{
            opacity: 0,
            y: 18,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
        >
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em]">
            <MailOpen size={16} />
            Invitation received
          </p>

          <h1 className="font-display mt-5 max-w-lg text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Someone invited you to plan something.
          </h1>

          <p className="mt-7 max-w-md leading-7 text-black/60">
            Join the outing with your invite code. Once everyone has
            joined, you&apos;ll each add your preferences before
            After5 builds a plan that works for the group.
          </p>

          <div className="mt-12 max-w-sm rotate-[2deg] border-[1.5px] border-black bg-[#e9dec8] p-6 shadow-[4px_4px_0_#171717]">
            <p className="font-display text-2xl font-semibold">
              No account required.
            </p>

            <p className="mt-3 text-sm leading-6 text-black/60">
              Your invite code connects you directly to the correct
              outing.
            </p>
          </div>
        </motion.aside>

        <motion.section
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.08,
          }}
          className="border-[1.5px] border-black bg-[#fffdf8] p-6 shadow-[7px_7px_0_#171717] sm:p-10 lg:p-12"
        >
          {outing ? (
            <OutingPreview
              outing={outing}
              displayName={displayName}
              isJoining={isJoining}
              errorMessage={errorMessage}
              onDisplayNameChange={setDisplayName}
              onBack={handleBack}
              onSubmit={handleJoin}
            />
          ) : (
            <InviteCodeForm
              inviteCode={inviteCode}
              isLoading={isFinding}
              errorMessage={errorMessage}
              onInviteCodeChange={handleInviteCodeChange}
              onSubmit={handleFindOuting}
            />
          )}
        </motion.section>
      </section>
    </main>
  );
}

export default JoinPage;