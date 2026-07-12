import { Check, Copy, Ticket } from "lucide-react";
import { useState } from "react";

type InviteCodeCardProps = {
  inviteCode: string;
};

function InviteCodeCard({
  inviteCode,
}: InviteCodeCardProps) {
  const [copied, setCopied] =
    useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        inviteCode,
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      // Ignore clipboard errors
    }
  }

  return (
    <aside className="rotate-[1deg] border-[1.5px] border-black bg-[#e9dec8] p-6 shadow-[5px_5px_0_#171717]">
      <div className="flex items-center gap-3">
        <Ticket size={22} />

        <p className="text-xs font-semibold uppercase tracking-[0.18em]">
          Invite Code
        </p>
      </div>

      <p className="font-display mt-5 text-5xl font-semibold tracking-[0.18em]">
        {inviteCode}
      </p>

      <button
        type="button"
        onClick={handleCopy}
        className="mt-6 flex items-center gap-2 text-sm font-semibold transition hover:opacity-70"
      >
        {copied ? (
          <>
            <Check size={16} />
            Copied
          </>
        ) : (
          <>
            <Copy size={16} />
            Copy Code
          </>
        )}
      </button>
    </aside>
  );
}

export default InviteCodeCard;