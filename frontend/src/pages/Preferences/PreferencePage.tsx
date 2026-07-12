import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  DollarSign,
  Car,
  Utensils,
  Trees,
  MoonStar,
} from "lucide-react";

import Button from "../../components/ui/Button";
import { savePreferences } from "../../services/preferenceService";

function PreferencePage() {
  const { outingId } = useParams();
  const navigate = useNavigate();

  const [budget, setBudget] = useState("");
  const [transportation, setTransportation] = useState("");
  const [dietary, setDietary] = useState("");
  const [environment, setEnvironment] = useState("");
  const [energy, setEnergy] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleContinue() {
    if (!outingId) return;

    setLoading(true);

    try {
      await savePreferences(Number(outingId), {
        budget,
        transportation,
        dietary,
        environment,
        energy,
      });

      navigate(`/plans/${outingId}`);
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to save preferences.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#171717]">
      <nav className="border-b-[1.5px] border-black px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="brand-logo">
            after5
          </Link>

          <Link
            to={`/waiting/${outingId}`}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em]">
          Preferences
        </p>

        <h1 className="font-display mt-4 text-5xl font-semibold">
          Tell us about tonight.
        </h1>

        <p className="mt-4 max-w-xl leading-7 text-black/60">
          These answers help After5 recommend something everyone can agree on.
        </p>

        <div className="mt-10 space-y-8">
          <div>
            <label className="mb-2 flex items-center gap-2 font-semibold">
              <DollarSign size={18} />
              Budget
            </label>

            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full border-[1.5px] border-black bg-[#fffdf8] p-4"
            >
              <option value="">Select budget</option>
              <option value="under20">Under $20</option>
              <option value="20to40">$20–40</option>
              <option value="40plus">$40+</option>
            </select>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Car size={18} />
              Transportation
            </label>

            <select
              value={transportation}
              onChange={(e) => setTransportation(e.target.value)}
              className="w-full border-[1.5px] border-black bg-[#fffdf8] p-4"
            >
              <option value="">Select transportation</option>
              <option value="walk">Walking</option>
              <option value="transit">Public Transit</option>
              <option value="car">Car</option>
              <option value="any">No Preference</option>
            </select>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Utensils size={18} />
              Dietary Restrictions
            </label>

            <input
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              className="w-full border-[1.5px] border-black bg-[#fffdf8] p-4"
              placeholder="Vegetarian, halal, allergies..."
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Trees size={18} />
              Indoor / Outdoor
            </label>

            <select
              value={environment}
              onChange={(e) => setEnvironment(e.target.value)}
              className="w-full border-[1.5px] border-black bg-[#fffdf8] p-4"
            >
              <option value="">Select one</option>
              <option value="indoor">Indoor</option>
              <option value="outdoor">Outdoor</option>
              <option value="either">Either</option>
            </select>
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 font-semibold">
              <MoonStar size={18} />
              Energy Level
            </label>

            <select
              value={energy}
              onChange={(e) => setEnergy(e.target.value)}
              className="w-full border-[1.5px] border-black bg-[#fffdf8] p-4"
            >
              <option value="">Select one</option>
              <option value="low">Chill</option>
              <option value="medium">Moderate</option>
              <option value="high">High Energy</option>
            </select>
          </div>
        </div>

        <div className="mt-12 flex justify-end">
          <Button
            type="button"
            disabled={
              loading ||
              !budget ||
              !transportation ||
              !environment ||
              !energy
            }
            onClick={handleContinue}
          >
            {loading ? "Saving..." : "Generate Plans"}

            {!loading && <ArrowRight size={18} />}
          </Button>
        </div>
      </section>
    </main>
  );
}

export default PreferencePage;