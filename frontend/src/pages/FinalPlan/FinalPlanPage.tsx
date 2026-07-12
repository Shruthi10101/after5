import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  ArrowLeft,
  BadgeDollarSign,
  BusFront,
  CheckCircle2,
  ExternalLink,
  Home,
  MapPin,
  Sparkles,
  Utensils,
} from "lucide-react";

import Button from "../../components/ui/Button";
import type { PlanOption } from "../../services/planService";

type FinalPlanState = {
  outingName: string;
  plan: PlanOption;
};

function FinalPlanPage() {
  const { outingId } = useParams();
  const location = useLocation();

  const [finalPlan, setFinalPlan] =
    useState<FinalPlanState | null>(null);

  useEffect(() => {
    const routeState =
      location.state as FinalPlanState | null;

    if (
      routeState?.outingName &&
      routeState.plan
    ) {
      setFinalPlan(routeState);
      return;
    }

    if (!outingId) {
      return;
    }

    const storedPlan =
      sessionStorage.getItem(
        `after5-final-plan-${outingId}`,
      );

    if (!storedPlan) {
      return;
    }

    try {
      const parsedPlan =
        JSON.parse(storedPlan) as FinalPlanState;
      setFinalPlan(parsedPlan);
    } catch {
      setFinalPlan(null);
    }
  }, [location.state, outingId]);

  if (!finalPlan) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f0e8] px-6 text-[#171717]">
        <div className="max-w-xl border-[1.5px] border-black bg-[#fffdf8] p-8 text-center shadow-[6px_6px_0_#171717]">
          <h1 className="font-display text-4xl font-semibold">
            No final plan was selected.
          </h1>

          <p className="mt-4 leading-7 text-black/60">
            Return to the recommendations page and choose a plan first.
          </p>

          <Link
            to={`/plans/${outingId}`}
            className="mt-7 inline-flex items-center gap-2 font-semibold underline underline-offset-4"
          >
            <ArrowLeft size={17} />
            Return to recommendations
          </Link>
        </div>
      </main>
    );
  }

  const { outingName, plan } = finalPlan;

  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#171717]">
      <nav className="border-b-[1.5px] border-black px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            to="/"
            className="brand-logo"
          >
            after5
          </Link>

          <Link
            to={`/plans/${outingId}`}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <ArrowLeft size={17} />
            Back to options
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-5xl px-6 py-12 md:px-12 md:py-16">
        <div className="border-b-[1.5px] border-black pb-10">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em]">
            <CheckCircle2 size={17} />
            Final plan confirmed
          </p>

          <h1 className="font-display mt-4 text-5xl font-semibold tracking-[-0.045em] sm:text-6xl">
            Your night is officially on the books.
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-black/60">
            This itinerary was selected for{" "}
            <span className="font-semibold text-black">
              {outingName}
            </span>
            .
          </p>
        </div>

        <article className="relative mx-auto mt-12 max-w-3xl rotate-[-0.5deg] border-[1.5px] border-black bg-[#fffdf8] p-7 shadow-[8px_8px_0_#171717] sm:p-10">
          <Sparkles
            className="absolute -right-4 -top-4 bg-[#f5f0e8]"
            size={32}
            strokeWidth={1.5}
          />

          <p className="text-xs font-semibold uppercase tracking-[0.2em]">
            Confirmed itinerary
          </p>

          <h2 className="font-display mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
            {plan.title}
          </h2>

          <div className="mt-8 space-y-6 border-y border-dashed border-black/30 py-7">
            <DetailRow
              icon={<MapPin size={20} />}
              label="Activity"
              value={plan.activity}
            />

            <DetailRow
              icon={<Utensils size={20} />}
              label="Food"
              value={plan.food}
            />

            <DetailRow
              icon={<BadgeDollarSign size={20} />}
              label="Estimated cost"
              value={plan.estimated_cost}
            />

            <DetailRow
              icon={<BusFront size={20} />}
              label="Transportation"
              value={plan.transportation_note}
            />
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="border-[1.5px] border-black bg-[#f5f0e8] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/45">
                Environment
              </p>

              <p className="mt-2 font-semibold">
                {plan.environment}
              </p>
            </div>

            <div className="border-[1.5px] border-black bg-[#f5f0e8] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/45">
                Energy match
              </p>

              <p className="mt-2 font-semibold">
                {plan.energy_match}
              </p>
            </div>
          </div>

          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/45">
              Why this plan works
            </p>

            <p className="mt-3 leading-7 text-black/65">
              {plan.reason}
            </p>
          </div>
        </article>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            type="button"
            onClick={() => window.print()}
          >
            Print itinerary
          </Button>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-black bg-[#fffdf8] px-6 py-3 font-semibold shadow-[3px_3px_0_#171717] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
          >
            <Home size={18} />
            Back home
          </Link>
        </div>
      </section>
    </main>
  );
}

type DetailRowProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

function DetailRow({
  icon,
  label,
  value,
}: DetailRowProps) {
  const sourceMarker = "Source:";
  const sourceIndex = value.lastIndexOf(sourceMarker);

  const detailText =
    sourceIndex >= 0
      ? value.slice(0, sourceIndex).trim()
      : value;

  const sourceUrl =
    sourceIndex >= 0
      ? value.slice(sourceIndex + sourceMarker.length).trim()
      : "";

  const hasValidSource =
    sourceUrl.startsWith("https://") ||
    sourceUrl.startsWith("http://");

  return (
    <div className="flex items-start gap-4">
      <div className="mt-1 shrink-0">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[0.14em] text-black/45">
          {label}
        </p>

        <p className="mt-1 font-medium leading-7">
          {detailText}
        </p>

        {hasValidSource && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4"
          >
            Verify location
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </div>
  );
}

export default FinalPlanPage;