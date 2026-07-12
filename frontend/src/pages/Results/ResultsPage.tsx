import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  BusFront,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Sparkles,
  Utensils,
} from "lucide-react";

import Button from "../../components/ui/Button";

import {
  generatePlans,
  type GeneratePlansResponse,
  type PlanOption,
} from "../../services/planService";

function ResultsPage() {
  const { outingId } = useParams();
  const navigate = useNavigate();

  const [result, setResult] =
    useState<GeneratePlansResponse | null>(null);

  const [selectedPlanId, setSelectedPlanId] =
    useState<string | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const [errorMessage, setErrorMessage] =
    useState("");

  useEffect(() => {
    async function loadPlans() {
      if (!outingId) {
        setErrorMessage("The outing could not be found.");
        setIsLoading(false);
        return;
      }

      try {
        const generatedPlans = await generatePlans(
          Number(outingId),
        );

        setResult(generatedPlans);
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "We could not generate your plans.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    void loadPlans();
  }, [outingId]);

  function handleConfirmPlan() {
    if (!outingId || !result || !selectedPlanId) {
      return;
    }

    const selectedPlan = result.plans.find(
      (plan) => plan.id === selectedPlanId,
    );

    if (!selectedPlan) {
      return;
    }

    sessionStorage.setItem(
      `after5-final-plan-${outingId}`,
      JSON.stringify({
        outing_name: result.outing_name,
        plan: selectedPlan,
      }),
    );

    navigate(`/final/${outingId}`, {
      state: {
        outingName: result.outing_name,
        plan: selectedPlan,
      },
    });
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f0e8] px-6 text-[#171717]">
        <div className="text-center">
          <Sparkles
            className="mx-auto animate-pulse"
            size={42}
            strokeWidth={1.6}
          />

          <h1 className="font-display mt-5 text-4xl font-semibold">
            Finding real places...
          </h1>

          <p className="mt-3 text-black/55">
            We are searching for current locations and comparing the
            submitted preferences.
          </p>
        </div>
      </main>
    );
  }

  if (!result) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f0e8] px-6 text-[#171717]">
        <div className="max-w-xl border-[1.5px] border-black bg-[#fffdf8] p-8 text-center shadow-[6px_6px_0_#171717]">
          <h1 className="font-display text-4xl font-semibold">
            We could not generate plans.
          </h1>

          <p className="mt-4 leading-7 text-black/60">
            {errorMessage}
          </p>

          <Link
            to={`/preferences/${outingId}`}
            className="mt-7 inline-flex items-center gap-2 font-semibold underline underline-offset-4"
          >
            <ArrowLeft size={17} />
            Return to preferences
          </Link>
        </div>
      </main>
    );
  }

  const selectedPlan = result.plans.find(
    (plan) => plan.id === selectedPlanId,
  );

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
            to={`/preferences/${outingId}`}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <ArrowLeft size={17} />
            Edit preferences
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
        <div className="border-b-[1.5px] border-black pb-10">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em]">
            <Sparkles size={16} />
            Recommended plans
          </p>

          <h1 className="font-display mt-4 text-5xl font-semibold tracking-[-0.045em] sm:text-6xl">
            Three ways to spend the night.
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-black/60">
            These options were built for{" "}
            <span className="font-semibold text-black">
              {result.outing_name}
            </span>{" "}
            using the submitted budget, transportation, environment,
            dietary, and energy preferences.
          </p>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-black/45">
            {result.used_ai
              ? "AI-assisted recommendations with web-verified locations"
              : "Rule-based fallback recommendations"}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {result.plans.map((plan, index) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              index={index}
              isSelected={selectedPlanId === plan.id}
              onSelect={() => setSelectedPlanId(plan.id)}
            />
          ))}
        </div>

        {selectedPlan && (
          <div className="mt-10 border-[1.5px] border-black bg-[#fffdf8] p-6 shadow-[5px_5px_0_#171717] sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="flex items-start gap-4">
              <CheckCircle2
                size={26}
                strokeWidth={1.8}
                className="mt-1 shrink-0"
              />

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em]">
                  Selected plan
                </p>

                <h2 className="font-display mt-2 text-3xl font-semibold">
                  {selectedPlan.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-black/60">
                  Confirm this choice to create the final itinerary.
                </p>
              </div>
            </div>

            <Button
              type="button"
              onClick={handleConfirmPlan}
              className="mt-6 w-full shrink-0 sm:mt-0 sm:w-auto"
            >
              Confirm final plan
              <ArrowRight size={18} />
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}

type PlanCardProps = {
  plan: PlanOption;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
};

function PlanCard({
  plan,
  index,
  isSelected,
  onSelect,
}: PlanCardProps) {
  const rotations = [
    "rotate-[-1deg]",
    "rotate-[1deg]",
    "rotate-[-0.5deg]",
  ];

  return (
    <article
      className={`flex h-full flex-col border-[1.5px] border-black bg-[#fffdf8] p-6 shadow-[6px_6px_0_#171717] transition hover:-translate-y-1 ${
        rotations[index % rotations.length]
      } ${
        isSelected
          ? "translate-x-[3px] translate-y-[3px] shadow-none"
          : ""
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em]">
        Option {index + 1}
      </p>

      <h2 className="font-display mt-3 text-3xl font-semibold leading-tight">
        {plan.title}
      </h2>

      <div className="mt-6 space-y-5 border-y border-dashed border-black/30 py-6">
        <DetailRow
          icon={<MapPin size={18} />}
          label="Activity"
          value={plan.activity}
        />

        <DetailRow
          icon={<Utensils size={18} />}
          label="Food"
          value={plan.food}
        />

        <DetailRow
          icon={<BadgeDollarSign size={18} />}
          label="Estimated cost"
          value={plan.estimated_cost}
        />

        <DetailRow
          icon={<BusFront size={18} />}
          label="Transportation"
          value={plan.transportation_note}
        />
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/45">
          Why it works
        </p>

        <p className="mt-3 text-sm leading-6 text-black/65">
          {plan.reason}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="border border-black px-3 py-1 text-xs font-semibold">
          {plan.environment}
        </span>

        <span className="border border-black px-3 py-1 text-xs font-semibold">
          {plan.energy_match}
        </span>
      </div>

      <button
        type="button"
        onClick={onSelect}
        className={`mt-8 w-full rounded-full border-[1.5px] border-black px-5 py-3 font-semibold transition ${
          isSelected
            ? "bg-black text-[#f5f0e8]"
            : "bg-[#f5f0e8] hover:bg-black hover:text-[#f5f0e8]"
        }`}
      >
        {isSelected ? "Selected" : "Choose this plan"}
      </button>
    </article>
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
    <div className="flex items-start gap-3">
      <div className="mt-0.5 shrink-0">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs uppercase tracking-[0.14em] text-black/45">
          {label}
        </p>

        <p className="mt-1 text-sm font-medium leading-6">
          {detailText}
        </p>

        {hasValidSource && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4"
          >
            Verify location
            <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
}

export default ResultsPage;