import type { FormEvent } from "react";
import { ArrowRight, KeyRound } from "lucide-react";

import Button from "../../components/ui/Button";

type InviteCodeFormProps = {
  inviteCode: string;
  isLoading: boolean;
  errorMessage: string;
  onInviteCodeChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

function InviteCodeForm({
  inviteCode,
  isLoading,
  errorMessage,
  onInviteCodeChange,
  onSubmit,
}: InviteCodeFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <div className="flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-black bg-[#f5f0e8]">
        <KeyRound size={25} strokeWidth={1.7} />
      </div>

      <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em]">
        Join a plan
      </p>

      <h1 className="font-display mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
        Have an invite code?
      </h1>

      <p className="mt-4 max-w-lg leading-7 text-black/60">
        Enter the six-character code your organizer shared with you.
      </p>

      <label className="mt-10 block">
        <span className="mb-3 block text-sm font-semibold">
          Invite code
        </span>

        <input
          required
          autoFocus
          autoComplete="off"
          spellCheck={false}
          maxLength={6}
          value={inviteCode}
          onChange={(event) =>
            onInviteCodeChange(
              event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""),
            )
          }
          placeholder="ABC234"
          className="w-full border-[1.5px] border-black bg-[#f5f0e8] px-5 py-5 text-center font-mono text-4xl font-semibold uppercase tracking-[0.35em] outline-none placeholder:text-black/20 focus:shadow-[4px_4px_0_#171717]"
        />
      </label>

      {errorMessage && (
        <div className="mt-6 border-[1.5px] border-black bg-[#f2d9cf] px-4 py-3 text-sm font-medium">
          {errorMessage}
        </div>
      )}

      <Button
        type="submit"
        disabled={isLoading || inviteCode.length !== 6}
        className="mt-8 w-full sm:w-auto"
      >
        {isLoading ? "Finding plan..." : "Find plan"}

        {!isLoading && <ArrowRight size={18} />}
      </Button>
    </form>
  );
}

export default InviteCodeForm;