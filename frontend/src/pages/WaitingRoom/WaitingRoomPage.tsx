import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  RefreshCw,
} from "lucide-react";

import Button from "../../components/ui/Button";

import type { Outing } from "../../types/outing";
import type { Participant } from "../../types/participant";

import {
  getOuting,
} from "../../services/outingService";

import {
  getParticipants,
} from "../../services/participantService";

import ParticipantList from "./ParticipantList";
import WaitingRoomHeader from "./WaitingRoomHeader";

function WaitingRoomPage() {
  const navigate = useNavigate();

  const { outingId } = useParams();

  const id = Number(outingId);

  const [outing, setOuting] =
    useState<Outing | null>(null);

  const [participants, setParticipants] =
    useState<Participant[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState("");

  const loadWaitingRoom =
    useCallback(
      async (
        showRefresh = false,
      ) => {
        if (showRefresh) {
          setRefreshing(true);
        }

        try {
          const [
            outingData,
            participantData,
          ] =
            await Promise.all([
              getOuting(id),
              getParticipants(id),
            ]);

          setOuting(outingData);

          setParticipants(
            participantData,
          );

          setError("");
        } catch (err) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load waiting room.",
          );
        } finally {
          setLoading(false);
          setRefreshing(false);
        }
      },
      [id],
    );

  useEffect(() => {
    void loadWaitingRoom();
  }, [loadWaitingRoom]);

  useEffect(() => {
    const interval =
      window.setInterval(() => {
        void loadWaitingRoom();
      }, 5000);

    return () =>
      window.clearInterval(
        interval,
      );
  }, [loadWaitingRoom]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f0e8]">
        <Loader2
          size={42}
          className="animate-spin"
        />
      </main>
    );
  }

  if (!outing) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f0e8]">
        <h1 className="font-display text-4xl">
          {error || "Outing not found"}
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#171717]">
      <nav className="border-b-[1.5px] border-black px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <Link
            to="/"
            className="brand-logo"
          >
            after5
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <ArrowLeft size={16} />
            Back Home
          </Link>

        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-12">

        <WaitingRoomHeader
          outing={outing}
        />         <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">

          <section className="border-[1.5px] border-black bg-[#fffdf8] p-8 shadow-[6px_6px_0_#171717]">

            <div className="flex items-center justify-between border-b-[1.5px] border-black pb-5">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em]">
                  Group Status
                </p>

                <h2 className="font-display mt-2 text-3xl font-semibold">
                  Waiting for everyone...
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  void loadWaitingRoom(true)
                }
                className="flex items-center gap-2 rounded-full border-[1.5px] border-black px-4 py-2 text-sm font-semibold transition hover:bg-black hover:text-white"
              >
                <RefreshCw
                  size={16}
                  className={
                    refreshing
                      ? "animate-spin"
                      : ""
                  }
                />

                Refresh
              </button>

            </div>

            <div className="mt-6 rounded-xl border border-dashed border-black/25 bg-[#f5f0e8] px-5 py-4">

              <p className="text-sm text-black/55">
                <strong>
                  {participants.length}
                </strong>{" "}
                participant
                {participants.length !== 1
                  ? "s"
                  : ""}{" "}
                joined.
              </p>

              <p className="mt-2 text-sm text-black/55">
                Once everyone has joined,
                each person will complete
                their preferences before
                After5 generates the best
                plans.
              </p>

            </div>

            <div className="mt-8">

              <ParticipantList
                participants={participants}
              />

            </div>

          </section>

          <aside className="h-fit rotate-[1deg] border-[1.5px] border-black bg-[#fffdf8] p-7 shadow-[5px_5px_0_#171717]">

            <p className="text-xs font-semibold uppercase tracking-[0.2em]">
              Organizer
            </p>

            <h2 className="font-display mt-3 text-3xl font-semibold">
              Ready?
            </h2>

            <p className="mt-4 leading-7 text-black/60">
              Continue once everyone has
              joined. Each participant will
              answer a few quick questions
              before plans are generated.
            </p>

            <Button
              type="button"
              className="mt-8 w-full"
              onClick={() =>
                navigate(
                  `/preferences/${id}`,
                )
              }
            >
              Continue

              <ArrowRight size={18} />
            </Button>

          </aside>

        </div>       </section>
    </main>
  );
}

export default WaitingRoomPage;